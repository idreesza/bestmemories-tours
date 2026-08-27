import { describe, expect, it } from 'vitest';
import { resolveBookingSelection } from './booking-pricing';

describe('booking selection pricing', () => {
  it('calculates a two-traveler combo on the server', () => {
    expect(resolveBookingSelection(['combo-best-jordan'], '2')).toMatchObject({
      labels: ['Best of Jordan — 3 Days'],
      estimatedTotal: 990,
      estimateRequiresQuote: false,
    });
  });

  it('requires a custom group quote for combos with three or more travelers', () => {
    expect(resolveBookingSelection(['combo-best-jordan'], '4')).toMatchObject({
      estimatedTotal: null,
      estimateRequiresQuote: true,
    });
  });

  it('rejects duplicate selections', () => {
    expect(() =>
      resolveBookingSelection(['combo-best-jordan', 'combo-best-jordan'], '2'),
    ).toThrow('Duplicate tour selection');
  });

  it.each([
    ['combo-best-jordan', 'classical-jordan-3day'],
    ['combo-adventure', 'petra-wadi-rum-2day'],
    ['combo-complete', 'complete-jordan-4day'],
  ])('rejects conflicting combo and tour selections', (combo, tour) => {
    expect(() => resolveBookingSelection([combo, tour], '2')).toThrow(
      'A recommended combo cannot be selected with its matching tour',
    );
  });
});