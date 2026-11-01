import { describe, expect, it } from "vitest";
import {
  isValidDepositAmount,
  minimumDepositCents,
  moneyToCents,
} from "../../src/lib/payment-money";

describe("deposit amount rules", () => {
  it("requires at least 20% of the quoted total and allows paying in full", () => {
    const total = moneyToCents("850.00");
    expect(total).toBe(85_000);
    expect(minimumDepositCents(total!)).toBe(17_000);
    expect(isValidDepositAmount(total!, 16_999)).toBe(false);
    expect(isValidDepositAmount(total!, 17_000)).toBe(true);
    expect(isValidDepositAmount(total!, 85_000)).toBe(true);
    expect(isValidDepositAmount(total!, 85_001)).toBe(false);
  });

  it("rounds decimal input to cents and rounds a minimum deposit up", () => {
    expect(moneyToCents("100.005")).toBe(10_001);
    expect(moneyToCents("100.004")).toBe(10_000);
    expect(minimumDepositCents(moneyToCents("100.01")!)).toBe(2_001);
    expect(isValidDepositAmount(10_001, 2_000)).toBe(false);
    expect(isValidDepositAmount(10_001, 2_001)).toBe(true);
  });

  it("rejects malformed or non-positive amounts", () => {
    expect(moneyToCents("1e3")).toBeNull();
    expect(moneyToCents("-10")).toBeNull();
    expect(moneyToCents("0")).toBe(0);
    expect(isValidDepositAmount(0, 1)).toBe(false);
  });
});
