import { describe, expect, it, vi } from "vitest";
import type { MpgsConfig } from "./mpgs";
import {
  confirmsCapturedPayment,
  verifyHostedPayment,
} from "./mpgs";

const config: MpgsConfig = {
  gatewayUrl: "https://gateway.example",
  merchantId: "merchant-test",
  apiUsername: "merchant.username",
  apiPassword: "test-password",
  apiVersion: "100",
  currency: "USD",
};

describe("MPGS hosted payment verification", () => {
  it("does not call MPGS when the result indicator does not match", async () => {
    const fetcher = vi.fn<typeof fetch>();

    await expect(
      verifyHostedPayment(
        {
          config,
          orderId: "BM-123-abcdef",
          resultIndicator: "wrong",
          successIndicator: "expected",
          expectedAmountCents: 20_000,
        },
        fetcher,
      ),
    ).resolves.toBe("FAILED");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("accepts only a successful, matching captured order", () => {
    expect(
      confirmsCapturedPayment(
        {
          result: "SUCCESS",
          order: {
            id: "BM-123-abcdef",
            amount: "200.00",
            currency: "USD",
            status: "CAPTURED",
            totalCapturedAmount: "200.00",
          },
        },
        "BM-123-abcdef",
        20_000,
        "USD",
      ),
    ).toBe(true);

    expect(
      confirmsCapturedPayment(
        {
          result: "SUCCESS",
          order: {
            id: "BM-123-abcdef",
            amount: "200.00",
            currency: "USD",
            status: "FAILED",
            totalCapturedAmount: "10.00",
          },
        },
        "BM-123-abcdef",
        20_000,
        "USD",
      ),
    ).toBe(false);
  });

  it("retrieves an order after an indicator match and verifies the returned amount", async () => {
    const fetcher = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          result: "SUCCESS",
          order: {
            id: "BM-123-abcdef",
            amount: "200.00",
            currency: "USD",
            status: "CAPTURED",
            totalCapturedAmount: "200.00",
          },
        }),
        { status: 200 },
      ),
    );

    await expect(
      verifyHostedPayment(
        {
          config,
          orderId: "BM-123-abcdef",
          resultIndicator: "expected-indicator",
          successIndicator: "expected-indicator",
          expectedAmountCents: 20_000,
        },
        fetcher,
      ),
    ).resolves.toBe("PAID");
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher.mock.calls[0]?.[1]?.method).toBe("GET");
  });
});
