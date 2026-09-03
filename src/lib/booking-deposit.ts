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
 * Booking amounts are currently stored as whole USD. For an odd total, the
 * 50% deposit is rounded up to the next whole dollar and the balance receives
 * the remaining dollar. Their sum always equals the server-calculated total.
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
  const depositAmountUsd = Math.ceil(totalUsd / 2);
  return {
    depositAmountUsd,
    remainingAmountUsd: totalUsd - depositAmountUsd,
    paymentStatus: 'deposit_pending',
  };
}