import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import type { HttpBindings } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";
import { env } from "./lib/env";
import { getCanonicalHostRedirect } from "./lib/canonical-host";
import { paymentHttpRoutes } from "./payments/http";
import { responseCompression } from "./lib/response-compression";

const app = new Hono<{ Bindings: HttpBindings }>();

app.use("*", async (c, next) => {
  if (env.isProduction) {
    const redirectUrl = getCanonicalHostRedirect({
      requestUrl: c.req.url,
      method: c.req.method,
      canonicalOrigin: env.publicAppOrigin,
      hostHeader: c.req.header("host"),
      forwardedHostHeader: c.req.header("x-forwarded-host"),
    });
    if (redirectUrl) {
      return c.redirect(redirectUrl, 308);
    }
  }
  await next();
});

app.use("*", responseCompression);

app.use("*", async (c, next) => {
  await next();
  const headers = new Headers(c.res.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (c.res.headers.get("content-type")?.includes("text/html")) {
    headers.set(
      "Content-Security-Policy-Report-Only",
      "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' https://*.gateway.mastercard.com https://test-network.mtf.gateway.mastercard.com; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://*.googleadservices.com https://*.doubleclick.net https://*.googlesyndication.com https://test-network.mtf.gateway.mastercard.com https://*.gateway.mastercard.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.googletagmanager.com https://*.google.com https://*.googleadservices.com https://*.doubleclick.net https://*.googlesyndication.com https://*.gateway.mastercard.com https://test-network.mtf.gateway.mastercard.com https://api.clerk.com https://*.clerk.accounts.dev; frame-src 'self' https://*.google.com https://*.doubleclick.net https://*.googlesyndication.com https://*.gateway.mastercard.com https://test-network.mtf.gateway.mastercard.com https://*.clerk.accounts.dev",
    );
  }
  if (env.isProduction) {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  c.res = new Response(c.res.body, {
    status: c.res.status,
    statusText: c.res.statusText,
    headers,
  });
});
app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));
app.use("/api/trpc/*", async (c) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});
app.route("/api/payments", paymentHttpRoutes);
app.all("/api/*", (c) => c.json({ error: "Not Found" }, 404));

export default app;

if (env.isProduction) {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app);

  const port = parseInt(process.env.PORT || "3000");
  serve({ fetch: app.fetch, port }, () => {
    console.log(`Server listening on port ${port}`);
  });
}
