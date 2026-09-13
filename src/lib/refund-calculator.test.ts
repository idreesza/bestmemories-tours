import { describe, expect, it } from 'vitest';
import { calculateRefund } from './refund-calculator';

describe('calculateRefund', () => {
  it('returns 50% of the 60% deposit more than 72 hours before the tour', () => {
    const expected = { status: 'exact', refundPercent: 50, refundOfTourPercent: 30, depositAmount: 120, refundAmount: 60 };
    expect(calculateRefund(200, 168)).toEqual(expected);
    expect(calculateRefund(200, 169)).toEqual(expected);
    expect(calculateRefund(200, 100)).toEqual(expected);
    expect(calculateRefund(200, 72.01)).toEqual(expected);
  });

  it('returns no refund at and within the 72-hour boundary', () => {
    const expected = { status: 'exact', refundPercent: 0, refundOfTourPercent: 0, depositAmount: 120, refundAmount: 0 };
    expect(calculateRefund(200, 72)).toEqual(expected);
    expect(calculateRefund(200, 0)).toEqual(expected);
  });
});