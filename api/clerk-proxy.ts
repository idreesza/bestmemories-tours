import type { Context, Next } from "hono";
import { env } from "./lib/env";

export const CLERK_PROXY_PATH = "/api/__clerk";
const CLERK_FAPI = "https://frontend-api.clerk.dev";

function publicHost(c: Context): string {
  return (
    c.req.header("x-forwarded-host")?.split(",")[0]?.trim() ||
    c.req.header("host") ||
    new URL(c.req.url).host
  );
}

export async function clerkProxyMiddleware(c: Context, next: Next) {
  if (!c.req.path.startsWith(CLERK_PROXY_PATH)) {
    return next();
  }

  if (!env.isProduction || !env.clerkSecretKey) {
    return c.json({ error: "Not Found" }, 404);
  }

  const target = new URL(c.req.url);
  target.protocol = "https:";
  target.host = new URL(CLERK_FAPI).host;
  target.pathname =
    target.pathname.replace(CLERK_PROXY_PATH, "") || "/";

  const headers = new Headers(c.req.raw.headers);
  headers.delete("host");
  headers.set("Clerk-Secret-Key", env.clerkSecretKey);
  headers.set(
    "Clerk-Proxy-Url",
    `https://${publicHost(c)}${CLERK_PROXY_PATH}`,
  );

  const method = c.req.raw.method;
  const response = await fetch(target, {
    method,
    headers,
    body: method === "GET" || method === "HEAD"
      ? undefined
      : await c.req.raw.arrayBuffer(),
    redirect: "manual",
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
}