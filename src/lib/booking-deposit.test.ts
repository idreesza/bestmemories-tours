import { describe, expect, it } from 'vitest';
import { calculateBookingDeposit } from './booking-deposit';

describe('booking deposit calculation', () => {
  it('splits a whole-USD total into 60% upfront and 40% remaining', () => {
    expect(calculateBookingDeposit(990)).toEqual({
      depositAmountUsd: 594,
      remainingAmountUsd: 396,
      paymentStatus: 'deposit_pending',
    });
  });

  it('rounds a fractional 60% deposit up and leaves the exact remainder', () => {
    expect(calculateBookingDeposit(333)).toEqual({
      depositAmountUsd: 200,
      remainingAmountUsd: 133,
      paymentStatus: 'deposit_pending',
    });
  });

  it.each([1, 2, 3, 333, 990])('always preserves the whole USD total for %i', (total) => {
    const plan = calculateBookingDeposit(total);
    expect((plan.depositAmountUsd ?? 0) + (plan.remainingAmountUsd ?? 0)).toBe(total);
    expect(plan.depositAmountUsd).toBe(Math.ceil(total * 0.6));
  });

  it('does not request a deposit before a quote supplies a total', () => {
    expect(calculateBookingDeposit(null)).toEqual({
      depositAmountUsd: null,
      remainingAmountUsd: null,
      paymentStatus: 'not_requested',
    });
  });
});