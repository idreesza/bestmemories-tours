import { describe, expect, it } from 'vitest';
import { calculateRefund } from './refund-calculator';

describe('calculateRefund', () => {
  it('returns a 50% refund more than 72 hours before the tour', () => {
    expect(calculateRefund(200, 168)).toEqual({ status: 'exact', refundPercent: 50, refundAmount: 100 });
    expect(calculateRefund(200, 169)).toEqual({ status: 'exact', refundPercent: 50, refundAmount: 100 });
    expect(calculateRefund(200, 100)).toEqual({ status: 'exact', refundPercent: 50, refundAmount: 100 });
    expect(calculateRefund(200, 72.01)).toEqual({ status: 'exact', refundPercent: 50, refundAmount: 100 });
  });

  it('returns no refund at and within the 72-hour boundary', () => {
    expect(calculateRefund(200, 72)).toEqual({ status: 'exact', refundPercent: 0, refundAmount: 0 });
    expect(calculateRefund(200, 0)).toEqual({ status: 'exact', refundPercent: 0, refundAmount: 0 });
  });
});