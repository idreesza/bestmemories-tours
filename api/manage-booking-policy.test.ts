import { describe, expect, it } from 'vitest';
import { cancellationRequestState, requiresAmendmentReview } from './manage-booking-policy';

describe('managed booking commercial-term protections', () => {
  it.each([
    ['pending', 'not_requested', false],
    ['pending', 'deposit_pending', false],
    ['pending', 'deposit_paid', true],
    ['pending', 'paid', true],
    ['confirmed', 'not_requested', true],
    ['cancellation_requested', 'not_requested', true],
  ] as const)('requires staff review for %s / %s when expected', (status, payment, expected) => {
    expect(requiresAmendmentReview(status, payment)).toBe(expected);
  });

  it('records every cancellation as a request rather than a completed cancellation', () => {
    expect(cancellationRequestState()).toEqual({
      cancellationStatus: 'cancellation_requested',
    });
  });
});