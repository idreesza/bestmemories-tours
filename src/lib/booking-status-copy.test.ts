import { describe, expect, it } from "vitest";
import { bookingPaymentMessages } from "./booking-status-copy";

describe("managed booking payment/status copy", () => {
  it("shows a due deposit only while deposit_pending", () => {
    expect(bookingPaymentMessages("pending", "deposit_pending", 990, 594))
      .toContain("60% deposit due: $594 USD.");
  });

  it.each(["deposit_paid", "paid"] as const)("does not say the deposit is due for %s", (status) => {
    expect(bookingPaymentMessages("pending", status, 990, 594).join(" "))
      .not.toContain("deposit due");
  });

  it("does not describe a confirmed booking as unconfirmed", () => {
    const copy = bookingPaymentMessages("confirmed", "deposit_paid", 990, 594).join(" ");
    expect(copy).toContain("Booking confirmed.");
    expect(copy).not.toContain("unconfirmed");
  });

  it("does not tell a confirmed booking that a deposit is due even if records are inconsistent", () => {
    const copy = bookingPaymentMessages("confirmed", "deposit_pending", 990, 594).join(" ");
    expect(copy).not.toContain("deposit due");
    expect(copy).not.toContain("unconfirmed");
    expect(copy).toContain("Booking confirmed.");
  });
});