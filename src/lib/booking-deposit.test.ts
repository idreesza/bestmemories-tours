import { describe, expect, it } from 'vitest';
import { calculateBookingDeposit } from './booking-deposit';

describe('booking deposit calculation', () => {
  it('splits an even whole-USD total exactly in half', () => {
    expect(calculateBookingDeposit(990)).toEqual({
      depositAmountUsd: 495,
      remainingAmountUsd: 495,
      paymentStatus: 'deposit_pending',
    });
  });

  it('rounds an odd-total deposit up and leaves the exact remainder', () => {
    expect(calculateBookingDeposit(335)).toEqual({
      depositAmountUsd: 168,
      remainingAmountUsd: 167,
      paymentStatus: 'deposit_pending',
    });
  });

  it('does not request a deposit before a quote supplies a total', () => {
    expect(calculateBookingDeposit(null)).toEqual({
      depositAmountUsd: null,
      remainingAmountUsd: null,
      paymentStatus: 'not_requested',
    });
  });
});