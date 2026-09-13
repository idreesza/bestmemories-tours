import { PAYMENT_POLICY } from '@/data/policies';

export type RefundCalculation = {
  status: 'exact';
  /** Eligible refund as a percentage of the upfront deposit. */
  refundPercent: 50 | 0;
  /** Eligible refund as a percentage of the full tour total. */
  refundOfTourPercent: 30 | 0;
  depositAmount: number;
  refundAmount: number;
};

/**
 * More than 72 hours receives 50% of the 60% upfront deposit, which equals
 * 30% of the full tour total. At or within 72 hours receives 0%.
 * This remains a quote until staff/payment processing completes.
 */
export function calculateRefund(tourCost: number, hoursBeforeStart: number): RefundCalculation {
  if (!Number.isFinite(tourCost) || tourCost < 0) {
    throw new RangeError('tourCost must be a non-negative finite number');
  }
  if (!Number.isFinite(hoursBeforeStart)) {
    throw new RangeError('hoursBeforeStart must be a finite number');
  }

  const depositAmount = tourCost * PAYMENT_POLICY.upfrontDepositPercent / 100;
  if (hoursBeforeStart > 72) {
    return {
      status: 'exact',
      refundPercent: 50,
      refundOfTourPercent: 30,
      depositAmount,
      refundAmount: depositAmount * 0.5,
    };
  }
  return {
    status: 'exact',
    refundPercent: 0,
    refundOfTourPercent: 0,
    depositAmount,
    refundAmount: 0,
  };
}