import { PAYMENT_POLICY } from '@/data/policies';

export type BookingDepositPlan =
  | {
      depositAmountUsd: number;
      remainingAmountUsd: number;
      paymentStatus: 'deposit_pending';
    }
  | {
      depositAmountUsd: null;
      remainingAmountUsd: null;
      paymentStatus: 'not_requested';
    };

/**
 * Booking amounts are currently stored as whole USD. The 60% deposit is
 * rounded up to the next whole dollar; the 40% balance receives the exact
 * remainder. Their sum always equals the server-calculated total.
 */
export function calculateBookingDeposit(totalUsd: number | null): BookingDepositPlan {
  if (totalUsd == null) {
    return {
      depositAmountUsd: null,
      remainingAmountUsd: null,
      paymentStatus: 'not_requested',
    };
  }
  if (!Number.isSafeInteger(totalUsd) || totalUsd < 0) {
    throw new RangeError('totalUsd must be a non-negative safe whole-USD amount');
  }
  const depositAmountUsd = Math.ceil(totalUsd * PAYMENT_POLICY.upfrontDepositPercent / 100);
  return {
    depositAmountUsd,
    remainingAmountUsd: totalUsd - depositAmountUsd,
    paymentStatus: 'deposit_pending',
  };
}