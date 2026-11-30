import { randomUUID } from "node:crypto";

interface VercelRequestLike {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}
interface VercelResponseLike {
  setHeader(name: string, value: string): void;
  status(code: number): VercelResponseLike;
  json(body: unknown): VercelResponseLike;
}

const MAX_BODY_BYTES = 24_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeText(value: unknown, limit = 3000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, limit).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
}

function fieldRows(fields: Record<string, unknown>): string {
  return Object.entries(fields)
    .filter(([key]) => key !== "website")
    .map(([key, raw]) => {
      const value = Array.isArray(raw) ? raw.map((item) => safeText(item, 250)).join(", ") : safeText(raw);
      return value ? `<tr><th align="left">${escapeHtml(key)}</th><td>${escapeHtml(value)}</td></tr>` : "";
    })
    .filter(Boolean)
    .join("");
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "METHOD_NOT_ALLOWED" });
  const rawLength = Number(req.headers["content-length"] ?? 0);
  if (rawLength > MAX_BODY_BYTES) return res.status(413).json({ error: "REQUEST_TOO_LARGE" });
  const body = req.body && typeof req.body === "object" ? req.body as Record<string, unknown> : {};
  const type = safeText(body.type, 30);
  const fields = body.fields && typeof body.fields === "object" && !Array.isArray(body.fields)
    ? body.fields as Record<string, unknown>
    : {};
  if (safeText(fields.website, 255)) return res.status(200).json({ success: true, spam: true });
  if (!["booking", "quote", "contact", "custom-tour"].includes(type)) {
    return res.status(400).json({ error: "INVALID_FORM_TYPE" });
  }
  const cleaned = Object.fromEntries(Object.entries(fields).map(([key, value]) => [
    key.slice(0, 50),
    Array.isArray(value) ? value.slice(0, 30).map((item) => safeText(item, 250)) : safeText(value),
  ]));
  const name = safeText(cleaned.fullName ?? cleaned.name, 255);
  const email = safeText(cleaned.email ?? cleaned.contact, 320);
  const emailIsValid = emailPattern.test(email);
  const dateIsValid = (value: unknown) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
  const quoteDatesAreValid =
    dateIsValid(cleaned.arrivalDate) && dateIsValid(cleaned.departureDate) && String(cleaned.departureDate) > String(cleaned.arrivalDate);
  const invalidTypeFields =
    (type === "quote" && (!emailIsValid || !safeText(cleaned.whatsapp, 64) || !quoteDatesAreValid || !safeText(cleaned.destinations, 3000))) ||
    (type === "booking" && (!emailIsValid || !safeText(cleaned.numTravelers, 10) || !Array.isArray(cleaned.tours) || cleaned.tours.length === 0)) ||
    (type === "contact" && (!safeText(cleaned.contact, 320) || (String(cleaned.contact).includes("@") && !emailPattern.test(String(cleaned.contact))))) ||
    (type === "custom-tour" && (!emailIsValid || !safeText(cleaned.travelers, 64)));
  if (name.length < 2 || (type !== "contact" && !emailIsValid) || invalidTypeFields) {
    return res.status(400).json({ error: "INVALID_FORM_FIELDS" });
  }
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_TO;
  const from = process.env.NOTIFY_FROM;
  if (!apiKey || !to || !from) return res.status(503).json({ error: "EMAIL_NOT_CONFIGURED" });

  const title = ({ booking: "Booking request", quote: "Quote request", contact: "Contact message", "custom-tour": "Custom tour request" } as const)[type as "booking" | "quote" | "contact" | "custom-tour"];
  const rows = fieldRows(cleaned);
  const base = { from, to: to.split(",").map((v) => v.trim()).filter(Boolean), ...(process.env.NOTIFY_CC ? { cc: process.env.NOTIFY_CC.split(",").map((v) => v.trim()).filter(Boolean) } : {}) };
  const send = async (payload: Record<string, unknown>) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Resend returned ${response.status}`);
  };
  try {
    await send({
      ...base,
      ...(emailPattern.test(email) ? { reply_to: email } : {}),
      subject: `${title} — ${name}`,
      html: `<h2>${title}</h2><table cellpadding="6" style="border-collapse:collapse">${rows}</table>`,
    });
    if (emailPattern.test(email)) {
      await send({
        from,
        to: [email],
        subject: "We received your request",
        html: `<p>Hello ${escapeHtml(name)},</p><p>Thank you for contacting Best Memories Tours. We received your ${title.toLowerCase()} and will get back to you shortly.</p>`,
      });
    }
    return res.status(200).json({ success: true, id: randomUUID(), bookingNumber: type === "booking" ? `BM-${Date.now().toString().slice(-8)}-${randomUUID().slice(0, 4).toUpperCase()}` : undefined });
  } catch (error) {
    console.error("Form email delivery failed", error);
    return res.status(502).json({ error: "EMAIL_DELIVERY_FAILED" });
  }
}
