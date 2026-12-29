import { paymentHttpRoutes } from "../payments/http.js";

interface VercelRequestLike {
  url?: string;
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  query: Record<string, string | string[] | undefined>;
  body?: unknown;
}
interface VercelResponseLike {
  status(code: number): VercelResponseLike;
  setHeader(name: string, value: string): void;
  send(body: Buffer): VercelResponseLike;
  json(body: unknown): VercelResponseLike;
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  const actionValue = req.query.action;
  const action = Array.isArray(actionValue) ? actionValue[0] ?? "" : actionValue ?? "";
  if (!["config", "session", "verify"].includes(action)) return res.status(404).json({ error: "NOT_FOUND" });
  const host = req.headers.host;
  const url = new URL(req.url ?? `/api/payments/${action}`, `https://${Array.isArray(host) ? host[0] : host ?? "bestmemories.tours"}`);
  url.pathname = `/${action}`;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (Array.isArray(value)) headers.set(key, value.join(", "));
    else if (value) headers.set(key, value);
  }
  const init: RequestInit = { method: req.method, headers };
  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
  }
  const response = await paymentHttpRoutes.fetch(new Request(url, init));
  res.status(response.status);
  response.headers.forEach((value, key) => res.setHeader(key, value));
  return res.send(Buffer.from(await response.arrayBuffer()));
}
