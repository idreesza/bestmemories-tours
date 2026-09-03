export type RefundCalculation = {
  status: 'exact';
  refundPercent: 50 | 0;
  refundAmount: number;
};

/**
 * More than 72 hours receives a 50% policy quote. At or within 72 hours
 * receives 0%. This remains a quote until staff/payment processing completes.
 */
export function calculateRefund(tourCost: number, hoursBeforeStart: number): RefundCalculation {
  if (!Number.isFinite(tourCost) || tourCost < 0) {
    throw new RangeError('tourCost must be a non-negative finite number');
  }
  if (!Number.isFinite(hoursBeforeStart)) {
    throw new RangeError('hoursBeforeStart must be a finite number');
  }

  if (hoursBeforeStart > 72) {
    return { status: 'exact', refundPercent: 50, refundAmount: tourCost * 0.5 };
  }
  return { status: 'exact', refundPercent: 0, refundAmount: 0 };
}