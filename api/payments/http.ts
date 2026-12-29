import { randomBytes } from "node:crypto";
import { Hono } from "hono";
import { z } from "zod";
import {
  centsToMoney,
  isValidDepositAmount,
  moneyToCents,
} from "../../src/lib/payment-money.js";
import { clientIp } from "../lib/client-ip.js";
import { env } from "../lib/env.js";
import { sendPaymentEmails } from "../lib/email.js";
import {
  buildMpgsAmount,
  equalIndicators,
  initiateCheckoutSession,
  retrieveMpgsOrder,
  confirmsCapturedPayment,
  type MpgsConfig,
} from "./mpgs.js";

const supportedLocales = ["en", "ar", "fr", "es", "zh", "it", "pt"] as const;
const localePrefix: Record<(typeof supportedLocales)[number], string> = {
  en: "",
  ar: "/ar",
  fr: "/fr",
  es: "/es",
  zh: "/zh",
  it: "/it",
  pt: "/pt",
};

const sessionInputSchema = z.object({
  fullName: z.string().trim().min(2).max(255),
  email: z.string().trim().email().max(320),
  whatsapp: z
    .string()
    .trim()
    .min(5)
    .max(64)
    .refine((value) => (value.match(/\d/g)?.length ?? 0) >= 5),
  bookingReference: z.string().trim().min(1).max(128),
  total: z.string().trim().min(1).max(32),
  amountPaid: z.string().trim().min(1).max(32),
  locale: z.enum(supportedLocales),
});

type SessionInput = z.infer<typeof sessionInputSchema>;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_SESSIONS_PER_IP = 10;
const MAX_SESSIONS_PER_EMAIL = 5;
const ipAttempts = new Map<string, number[]>();
const emailAttempts = new Map<string, number[]>();

function isRateLimited(map: Map<string, number[]>, key: string, max: number) {
  const now = Date.now();
  for (const [oldKey, timestamps] of map) {
    const current = timestamps.filter((time) => now - time < RATE_WINDOW_MS);
    if (current.length === 0) map.delete(oldKey);
    else map.set(oldKey, current);
  }
  const recent = (map.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS,
  );
  if (recent.length >= max) return true;
  recent.push(now);
  map.set(key, recent);
  return false;
}

function safeGatewayUrl(): string | null {
  try {
    const url = new URL(env.mpgsGatewayUrl);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      (url.pathname !== "/" && url.pathname !== "")
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function getMpgsConfig(): MpgsConfig | null {
  const gatewayUrl = safeGatewayUrl();
  if (
    !gatewayUrl ||
    !env.mpgsMerchantId ||
    !env.mpgsApiUsername ||
    !env.mpgsApiPassword ||
    !/^\d{1,3}$/.test(env.mpgsApiVersion) ||
    env.paymentCurrency !== "USD"
  ) {
    return null;
  }
  return {
    gatewayUrl,
    merchantId: env.mpgsMerchantId,
    apiUsername: env.mpgsApiUsername,
    apiPassword: env.mpgsApiPassword,
    apiVersion: env.mpgsApiVersion,
    currency: env.paymentCurrency,
  };
}

function paymentPageOrigin(requestUrl: string): string {
  return env.publicAppOrigin || new URL(requestUrl).origin;
}

function createOrderId(): string {
  return `BM-${Date.now()}-${randomBytes(5).toString("hex")}`;
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  return {
    firstName: parts[0]!.slice(0, 100),
    lastName: parts.slice(1).join(" ").slice(0, 100),
  };
}

// No database: pending checkouts are kept in memory for 48 hours. The payment
// gateway is always the source of truth, so if the server restarts the order
// is still verified (and emailed) using the details stored on the gateway.
type PaymentRecord = {
  orderId: string;
  fullName: string;
  email: string;
  whatsapp: string;
  bookingReference: string;
  total: string;
  amountPaid: string;
  currency: string;
  successIndicator: string | null;
  status: "PENDING" | "PAID" | "FAILED";
  createdAt: number;
};

const PENDING_TTL_MS = 48 * 60 * 60 * 1000;
const payments = new Map<string, PaymentRecord>();
const emailedOrders = new Set<string>();

function prunePayments() {
  const now = Date.now();
  for (const [orderId, record] of payments) {
    if (now - record.createdAt > PENDING_TTL_MS) payments.delete(orderId);
  }
  while (emailedOrders.size > 5000) {
    const oldest = emailedOrders.values().next().value;
    if (oldest === undefined) break;
    emailedOrders.delete(oldest);
  }
}

function orderDescription(bookingReference: string, total: string, currency: string) {
  return `Deposit for ${bookingReference} (quote total ${currency} ${total})`;
}

type Loose = Record<string, unknown>;
const text = (value: unknown) =>
  typeof value === "string" ? value : typeof value === "number" ? String(value) : "";

function recordFromGateway(
  response: unknown,
  orderId: string,
  currency: string,
): PaymentRecord | null {
  const root = (response ?? {}) as Loose;
  const order = (root.order as Loose | undefined) ?? root;
  const customer =
    (root.customer as Loose | undefined) ?? (order.customer as Loose | undefined) ?? {};
  const amountCents = moneyToCents(text(order.amount));
  if (amountCents === null) return null;
  const match = /^Deposit for (.+) \(quote total [A-Z]{3} (\d+(?:\.\d{1,2})?)\)$/.exec(
    text(order.description ?? root.description),
  );
  const totalCents = match ? moneyToCents(match[2]!) : null;
  const fullName = [text(customer.firstName), text(customer.lastName)]
    .filter(Boolean)
    .join(" ");
  return {
    orderId,
    fullName: fullName || "Unknown",
    email: text(customer.email),
    whatsapp: "",
    bookingReference: match?.[1] ?? "",
    total: centsToMoney(totalCents ?? amountCents),
    amountPaid: centsToMoney(amountCents),
    currency,
    successIndicator: null,
    status: "PENDING",
    createdAt: Date.now(),
  };
}

function responseSummary(payment: PaymentRecord) {
  const totalCents = moneyToCents(payment.total) ?? 0;
  const amountPaidCents = moneyToCents(payment.amountPaid) ?? 0;
  return {
    orderId: payment.orderId,
    bookingReference: payment.bookingReference,
    totalCents,
    amountPaidCents,
    remainingBalanceCents: Math.max(0, totalCents - amountPaidCents),
    currency: payment.currency,
    status: payment.status,
  };
}

async function emailPaidOrder(payment: PaymentRecord) {
  if (emailedOrders.has(payment.orderId)) return;
  emailedOrders.add(payment.orderId);
  const totalCents = moneyToCents(payment.total) ?? 0;
  const paidCents = moneyToCents(payment.amountPaid) ?? 0;
  const result = await sendPaymentEmails({
    orderId: payment.orderId,
    bookingReference: payment.bookingReference,
    fullName: payment.fullName,
    email: payment.email,
    whatsapp: payment.whatsapp,
    amountPaid: payment.amountPaid,
    total: payment.total,
    remaining: centsToMoney(Math.max(0, totalCents - paidCents)),
    currency: payment.currency,
  });
  if (!result.businessSent || !result.customerSent) {
    console.error("Payment verified but email delivery failed:", {
      orderId: payment.orderId,
      ...result,
    });
  }
}

export const paymentHttpRoutes = new Hono();

paymentHttpRoutes.get("/config", (c) => {
  c.header("Cache-Control", "no-store");
  return c.json({
    configured: Boolean(getMpgsConfig()),
    gatewayUrl: safeGatewayUrl(),
  });
});

paymentHttpRoutes.post("/session", async (c) => {
  const config = getMpgsConfig();
  if (!config) {
    return c.json({ error: "PAYMENTS_NOT_CONFIGURED" }, 503);
  }

  let body: unknown;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ error: "INVALID_REQUEST" }, 400);
  }
  const parsed = sessionInputSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "INVALID_REQUEST" }, 400);
  }
  const input: SessionInput = parsed.data;
  const totalCents = moneyToCents(input.total);
  const amountPaidCents = moneyToCents(input.amountPaid);
  if (
    totalCents === null ||
    amountPaidCents === null ||
    !isValidDepositAmount(totalCents, amountPaidCents)
  ) {
    return c.json({ error: "INVALID_AMOUNT" }, 400);
  }

  const ip = clientIp(c.req.raw);
  if (
    isRateLimited(ipAttempts, ip, MAX_SESSIONS_PER_IP) ||
    isRateLimited(
      emailAttempts,
      input.email.toLocaleLowerCase("en"),
      MAX_SESSIONS_PER_EMAIL,
    )
  ) {
    return c.json({ error: "TOO_MANY_REQUESTS" }, 429);
  }

  prunePayments();
  const total = centsToMoney(totalCents);
  const amountPaid = centsToMoney(amountPaidCents);
  const orderId = createOrderId();
  const origin = paymentPageOrigin(c.req.url);
  const prefix = localePrefix[input.locale];
  const returnUrl = `${origin}${prefix}/pay/result?orderId=${encodeURIComponent(orderId)}`;
  const cancelUrl = `${origin}${prefix}/pay?cancelled=1`;
  const { firstName, lastName } = splitName(input.fullName);
  const bookingReference = input.bookingReference.replace(/\s+/g, " ").trim();
  const record: PaymentRecord = {
    orderId,
    fullName: input.fullName,
    email: input.email,
    whatsapp: input.whatsapp,
    bookingReference,
    total,
    amountPaid,
    currency: config.currency,
    successIndicator: null,
    status: "PENDING",
    createdAt: Date.now(),
  };
  payments.set(orderId, record);

  try {
    const { sessionId, successIndicator } = await initiateCheckoutSession(config, {
      apiOperation: "INITIATE_CHECKOUT",
      checkoutMode: "WEBSITE",
      interaction: {
        operation: "PURCHASE",
        merchant: {
          name: "Best Memories Tour Guides & Drivers",
          url: env.publicAppOrigin || origin,
        },
        returnUrl,
        cancelUrl,
        displayControl: {
          billingAddress: "HIDE",
          shipping: "HIDE",
        },
      },
      order: {
        id: orderId,
        amount: buildMpgsAmount(amountPaidCents),
        currency: config.currency,
        description: orderDescription(bookingReference, total, config.currency).slice(0, 127),
      },
      customer: {
        email: input.email,
        firstName,
        lastName,
      },
    });
    record.successIndicator = successIndicator;
    return c.json({ sessionId });
  } catch {
    record.status = "FAILED";
    return c.json({ error: "PAYMENT_SESSION_FAILED" }, 502);
  }
});

paymentHttpRoutes.get("/verify", async (c) => {
  c.header("Cache-Control", "no-store");
  const orderId = c.req.query("orderId")?.trim() ?? "";
  const resultIndicator = c.req.query("resultIndicator") ?? "";
  if (!/^BM-\d{10,}-[a-f0-9]{10}$/.test(orderId)) {
    return c.json({ error: "PAYMENT_NOT_FOUND" }, 404);
  }

  prunePayments();
  const known = payments.get(orderId);
  if (known && known.status !== "PENDING") {
    return c.json(responseSummary(known));
  }
  if (known && !resultIndicator) {
    return c.json(responseSummary(known));
  }
  if (
    known?.successIndicator &&
    !equalIndicators(resultIndicator, known.successIndicator)
  ) {
    known.status = "FAILED";
    return c.json(responseSummary(known));
  }

  const config = getMpgsConfig();
  if (!config) {
    return c.json({ error: "PAYMENTS_NOT_CONFIGURED" }, 503);
  }

  let gatewayResponse: Awaited<ReturnType<typeof retrieveMpgsOrder>>;
  try {
    gatewayResponse = await retrieveMpgsOrder(config, orderId);
  } catch {
    return c.json({ error: "PAYMENT_VERIFICATION_PENDING" }, 503);
  }

  const payment = known ?? recordFromGateway(gatewayResponse, orderId, config.currency);
  if (!payment) return c.json({ error: "PAYMENT_NOT_FOUND" }, 404);
  const expectedCents = moneyToCents(payment.amountPaid);
  if (expectedCents === null) {
    return c.json({ error: "PAYMENT_VERIFICATION_FAILED" }, 500);
  }

  const paid = confirmsCapturedPayment(
    gatewayResponse,
    orderId,
    expectedCents,
    config.currency,
  );
  payment.status = paid ? "PAID" : resultIndicator ? "FAILED" : "PENDING";
  payments.set(orderId, payment);
  if (paid) await emailPaidOrder(payment);
  return c.json(responseSummary(payment));
});
