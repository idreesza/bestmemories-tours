import { timingSafeEqual } from "node:crypto";
import {
  centsToMoney,
  moneyToCents,
} from "../../src/lib/payment-money.js";

export type MpgsConfig = {
  gatewayUrl: string;
  merchantId: string;
  apiUsername: string;
  apiPassword: string;
  apiVersion: string;
  currency: string;
};

type GatewayOrder = {
  id?: string;
  amount?: string | number;
  currency?: string;
  status?: string;
  totalCapturedAmount?: string | number;
};

type GatewayOrderResponse = {
  result?: string;
  status?: string;
  order?: GatewayOrder;
  id?: string;
  amount?: string | number;
  currency?: string;
  totalCapturedAmount?: string | number;
};

function basicAuthorization(config: MpgsConfig): string {
  const token = Buffer.from(
    `${config.apiUsername}:${config.apiPassword}`,
    "utf8",
  ).toString("base64");
  return `Basic ${token}`;
}

export function equalIndicators(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const providedBuffer = Buffer.from(provided, "utf8");
  const expectedBuffer = Buffer.from(expected, "utf8");
  if (providedBuffer.length !== expectedBuffer.length) return false;
  return timingSafeEqual(providedBuffer, expectedBuffer);
}

export async function initiateCheckoutSession(
  config: MpgsConfig,
  payload: Record<string, unknown>,
  fetcher: typeof fetch = fetch,
): Promise<{ sessionId: string; successIndicator: string }> {
  const endpoint = new URL(
    `/api/rest/version/${encodeURIComponent(config.apiVersion)}/merchant/${encodeURIComponent(config.merchantId)}/session`,
    config.gatewayUrl,
  );
  const response = await fetcher(endpoint, {
    method: "POST",
    headers: {
      Authorization: basicAuthorization(config),
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error("MPGS checkout session request failed");

  const result = (await response.json()) as {
    session?: { id?: string };
    successIndicator?: string;
  };
  if (
    typeof result.session?.id !== "string" ||
    typeof result.successIndicator !== "string" ||
    result.successIndicator.length === 0
  ) {
    throw new Error("MPGS checkout session response was incomplete");
  }

  return {
    sessionId: result.session.id,
    successIndicator: result.successIndicator,
  };
}

export async function retrieveMpgsOrder(
  config: MpgsConfig,
  orderId: string,
  fetcher: typeof fetch = fetch,
): Promise<GatewayOrderResponse> {
  const endpoint = new URL(
    `/api/rest/version/${encodeURIComponent(config.apiVersion)}/merchant/${encodeURIComponent(config.merchantId)}/order/${encodeURIComponent(orderId)}`,
    config.gatewayUrl,
  );
  const response = await fetcher(endpoint, {
    method: "GET",
    headers: {
      Authorization: basicAuthorization(config),
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error("MPGS order verification request failed");
  return (await response.json()) as GatewayOrderResponse;
}

export function confirmsCapturedPayment(
  response: GatewayOrderResponse,
  expectedOrderId: string,
  expectedAmountCents: number,
  expectedCurrency: string,
): boolean {
  const order = response.order ?? response;
  const capturedAmount = moneyToCents(order.totalCapturedAmount ?? "");
  const orderAmount = moneyToCents(order.amount ?? "");
  const status = order.status ?? response.status;

  return (
    response.result === "SUCCESS" &&
    order.id === expectedOrderId &&
    orderAmount === expectedAmountCents &&
    order.currency === expectedCurrency &&
    (status === "CAPTURED" || capturedAmount === expectedAmountCents)
  );
}

export async function verifyHostedPayment(
  input: {
    config: MpgsConfig;
    orderId: string;
    resultIndicator: string;
    successIndicator: string;
    expectedAmountCents: number;
  },
  fetcher: typeof fetch = fetch,
): Promise<"PAID" | "FAILED"> {
  if (!equalIndicators(input.resultIndicator, input.successIndicator)) {
    return "FAILED";
  }

  const order = await retrieveMpgsOrder(input.config, input.orderId, fetcher);
  return confirmsCapturedPayment(
    order,
    input.orderId,
    input.expectedAmountCents,
    input.config.currency,
  )
    ? "PAID"
    : "FAILED";
}

export function buildMpgsAmount(amountCents: number): string {
  return centsToMoney(amountCents);
}
