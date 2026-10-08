import { randomBytes } from "node:crypto";
import { Hono } from "hono";
import { z } from "zod";
import { and, eq } from "drizzle-orm";
import { getDb } from "../queries/connection";
import { hostedPayments } from "@db/schema";
import {
  centsToMoney,
  isValidDepositAmount,
  moneyToCents,
} from "@db/payment-money";
import { clientIp } from "../lib/client-ip";
import { env } from "../lib/env";
import {
  buildMpgsAmount,
  equalIndicators,
  initiateCheckoutSession,
  verifyHostedPayment,
  type MpgsConfig,
} from "./mpgs";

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

function responseSummary(payment: {
  orderId: string;
  bookingReference: string;
  total: string;
  amountPaid: string;
  currency: string;
  status: "PENDING" | "PAID" | "FAILED";
}) {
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
    return c.json(
      { error: "PAYMENTS_NOT_CONFIGURED" },
      503,
    );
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

  const total = centsToMoney(totalCents);
  const amountPaid = centsToMoney(amountPaidCents);
  const orderId = createOrderId();
  const origin = paymentPageOrigin(c.req.url);
  const prefix = localePrefix[input.locale];
  const returnUrl = `${origin}${prefix}/pay/result?orderId=${encodeURIComponent(orderId)}`;
  const cancelUrl = `${origin}${prefix}/pay?cancelled=1`;
  const { firstName, lastName } = splitName(input.fullName);
  const bookingReference = input.bookingReference.replace(/\s+/g, " ").trim();
  const db = getDb();

  try {
    await db.insert(hostedPayments).values({
      orderId,
      fullName: input.fullName,
      email: input.email,
      whatsapp: input.whatsapp,
      bookingReference,
      total,
      amountPaid,
      currency: config.currency,
      status: "PENDING",
    });
  } catch {
    return c.json({ error: "PAYMENT_UNAVAILABLE" }, 503);
  }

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
        description: `Deposit for ${bookingReference}`.slice(0, 255),
      },
      customer: {
        email: input.email,
        firstName,
        lastName,
      },
    });

    await db
      .update(hostedPayments)
      .set({ successIndicator })
      .where(eq(hostedPayments.orderId, orderId));

    return c.json({ sessionId });
  } catch {
    await db
      .update(hostedPayments)
      .set({ status: "FAILED" })
      .where(eq(hostedPayments.orderId, orderId))
      .catch(() => undefined);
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

  const db = getDb();
  const [payment] = await db
    .select()
    .from(hostedPayments)
    .where(eq(hostedPayments.orderId, orderId))
    .limit(1);
  if (!payment) return c.json({ error: "PAYMENT_NOT_FOUND" }, 404);

  if (payment.status !== "PENDING") {
    return c.json(responseSummary(payment));
  }

  if (!resultIndicator || !payment.successIndicator) {
    return c.json(responseSummary(payment));
  }

  if (!equalIndicators(resultIndicator, payment.successIndicator)) {
    const [updated] = await db
      .update(hostedPayments)
      .set({ status: "FAILED" })
      .where(
        and(
          eq(hostedPayments.orderId, orderId),
          eq(hostedPayments.status, "PENDING"),
        ),
      )
      .returning();
    return c.json(responseSummary(updated ?? payment));
  }

  const config = getMpgsConfig();
  if (!config) {
    return c.json({ error: "PAYMENTS_NOT_CONFIGURED" }, 503);
  }

  const amountPaidCents = moneyToCents(payment.amountPaid);
  if (amountPaidCents === null) {
    return c.json({ error: "PAYMENT_VERIFICATION_FAILED" }, 500);
  }

  let newStatus: "PAID" | "FAILED";
  try {
    newStatus = await verifyHostedPayment(
      {
        config,
        orderId,
        resultIndicator,
        successIndicator: payment.successIndicator,
        expectedAmountCents: amountPaidCents,
      },
    );
  } catch {
    return c.json({ error: "PAYMENT_VERIFICATION_PENDING" }, 503);
  }

  const [updated] = await db
    .update(hostedPayments)
    .set({ status: newStatus })
    .where(
      and(
        eq(hostedPayments.orderId, orderId),
        eq(hostedPayments.status, "PENDING"),
      ),
    )
    .returning();

  const current = updated ?? (await db
    .select()
    .from(hostedPayments)
    .where(eq(hostedPayments.orderId, orderId))
    .limit(1))[0];
  if (!current) return c.json({ error: "PAYMENT_NOT_FOUND" }, 404);
  return c.json(responseSummary(current));
});
