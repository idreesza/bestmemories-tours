import type { Hono } from "hono";
import type { HttpBindings } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import fs from "fs";
import path from "path";

type App = Hono<{ Bindings: HttpBindings }>;

const PRERENDERED_ROUTES = new Set([
  "/",
  "/tours",
  "/destinations",
  "/jordan-map",
  "/guides",
  "/gallery",
  "/contact",
  "/custom-tour",
]);

// Old tour detail pages that Google may still have indexed. 301 them to the
// closest live page so old links keep working and SEO value is preserved.
const REMOVED_TOUR_REDIRECTS: Record<string, string> = {
  "/tours/petra-full-day-tour": "/tours/petra-wadi-rum-2-day-tour",
  "/tours/wadi-rum-desert-experience": "/tours/petra-wadi-rum-2-day-tour",
  "/tours/aqaba-red-sea-adventure": "/tours",
  "/tours/dana-biosphere-reserve-tour": "/tours",
  "/tours/ajloun-castle-forest-tour": "/tours/jerash-amman-city-tour",
  "/tours/religious-biblical-jordan-tour": "/tours/dead-sea-baptism-site-tour",
  "/tours/wadi-mujib-siq-trail-tour": "/tours/dead-sea-baptism-site-tour",
};

function setSecurityHeaders(headers: Headers) {
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
}

export function serveStaticFiles(app: App) {
  const distPath = path.resolve(import.meta.dirname, "../dist/public");

  app.use("*", async (c, next) => {
    await next();
    setSecurityHeaders(c.res.headers);
  });

  // Cache static assets aggressively: hashed bundles are immutable, media
  // files change rarely. HTML is always revalidated so deploys show instantly.
  app.use("*", async (c, next) => {
    await next();
    const p = c.req.path;
    if (c.res.status !== 200) return;
    if (p.startsWith("/assets/")) {
      c.res.headers.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (/\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf)$/i.test(p)) {
      c.res.headers.set("Cache-Control", "public, max-age=2592000, stale-while-revalidate=86400");
    } else if (/\.(js|css)$/i.test(p)) {
      c.res.headers.set("Cache-Control", "public, max-age=86400");
    } else {
      c.res.headers.set("Cache-Control", "no-cache");
    }
  });

  // Prerendered HTML routes (normalize trailing slashes)
  app.get("*", async (c, next) => {
    const pathname = c.req.path.replace(/\/+$/, "") || "/";
    const redirect = REMOVED_TOUR_REDIRECTS[pathname];
    if (redirect) {
      return c.redirect(redirect, 301);
    }
    if (PRERENDERED_ROUTES.has(pathname)) {
      const file =
        pathname === "/"
          ? path.join(distPath, "index.html")
          : path.join(distPath, pathname.slice(1), "index.html");
      if (fs.existsSync(file)) {
        return c.html(fs.readFileSync(file, "utf-8"));
      }
    }
    return next();
  });

  app.use("*", serveStatic({ root: "./dist/public" }));

  app.notFound((c) => {
    const accept = c.req.header("accept") ?? "";
    if (!accept.includes("text/html")) {
      return c.json({ error: "Not Found" }, 404);
    }
    const notFoundPath = path.resolve(distPath, "404.html");
    const fallbackPath = path.resolve(distPath, "index.html");
    const usePath = fs.existsSync(notFoundPath) ? notFoundPath : fallbackPath;
    return c.html(fs.readFileSync(usePath, "utf-8"), 404);
  });
}
