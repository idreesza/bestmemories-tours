import { PAYMENT_POLICY } from '@/data/policies';

export function bookingPaymentMessages(
  bookingStatus: string,
  paymentStatus: string,
  totalUsd: number | null,
  depositUsd: number | null,
): string[] {
  const messages: string[] = [];
  if (totalUsd == null) messages.push("Full USD total: quote required.");
  else messages.push(`Full USD total: $${totalUsd} USD.`);

  if (bookingStatus === "confirmed" && paymentStatus === "deposit_pending") {
    messages.push("Deposit status is awaiting staff reconciliation; no payment instruction is issued here.");
  } else if (paymentStatus === "deposit_pending" && depositUsd != null) {
    messages.push(`${PAYMENT_POLICY.upfrontDepositPercent}% deposit due: $${depositUsd} USD.`);
    messages.push(`${PAYMENT_POLICY.remainingBalancePercent}% remaining balance: $${(totalUsd ?? depositUsd) - depositUsd} USD.`);
  } else if (paymentStatus === "deposit_paid") {
    messages.push(`${PAYMENT_POLICY.upfrontDepositPercent}% upfront deposit received and verified.`);
    if (totalUsd != null && depositUsd != null) {
      messages.push(`${PAYMENT_POLICY.remainingBalancePercent}% remaining balance: $${totalUsd - depositUsd} USD.`);
    }
  } else if (paymentStatus === "paid") {
    messages.push("Payment received in full.");
  } else if (paymentStatus === "refunded") {
    messages.push("Payment status: refunded.");
  } else if (paymentStatus === "partially_refunded") {
    messages.push("Payment status: partially refunded; contact staff for the verified balance.");
  } else {
    messages.push("Deposit not requested; staff must first supply or verify the exact payable total.");
  }

  if (bookingStatus === "confirmed") {
    messages.push("Booking confirmed.");
  } else if (paymentStatus === "deposit_pending") {
    messages.push("Booking pending and unconfirmed until the deposit is successfully verified.");
  } else {
    messages.push(`Booking status: ${bookingStatus}.`);
  }
  return messages;
}