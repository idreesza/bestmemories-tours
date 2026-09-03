import { describe, expect, it } from 'vitest';
import {
  GUIDE_COST_JD,
  PURPLE_TENT_PER_PERSON_USD,
  resolveBookingSelection,
} from './booking-pricing';
import { generateBookingNumber } from './booking-number';
import { calculateBookingDeposit } from '../src/lib/booking-deposit';

describe('booking selection pricing', () => {
  it('calculates a two-traveler combo on the server', () => {
    const selection = resolveBookingSelection(['combo-best-jordan'], '2');
    expect(selection).toMatchObject({
      labels: ['Best of Jordan — 3 Days'],
      estimatedTotal: 990,
      estimateRequiresQuote: false,
    });
    expect(calculateBookingDeposit(selection.estimatedTotal)).toMatchObject({
      depositAmountUsd: 594,
      remainingAmountUsd: 396,
      paymentStatus: 'deposit_pending',
    });
  });

  it('requires a custom group quote for combos with three or more travelers', () => {
    const selection = resolveBookingSelection(['combo-best-jordan'], '4');
    expect(selection).toMatchObject({
      estimatedTotal: null,
      estimateRequiresQuote: true,
    });
    expect(calculateBookingDeposit(selection.estimatedTotal)).toMatchObject({
      depositAmountUsd: null,
      paymentStatus: 'not_requested',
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

  it('allows an optional guide for up to seven guests', () => {
    expect(resolveBookingSelection(['jerash-half-day'], '7', { guideSelected: true }))
      .toMatchObject({
        guideSelected: true,
        guideRequired: false,
        guideCostJd: GUIDE_COST_JD,
      });
  });

  it('enforces and prices a guide for eight or more guests server-side', () => {
    expect(resolveBookingSelection(['jerash-half-day'], '8', { guideSelected: false }))
      .toMatchObject({
        guideSelected: true,
        guideRequired: true,
        guideCostJd: 120,
      });
  });

  it('requires an exact count for 11+ and prices without undercharging', () => {
    expect(() => resolveBookingSelection(['jerash-half-day'], '11+')).toThrow(
      'exact number of travelers',
    );
    const selection = resolveBookingSelection(['jerash-half-day'], '11+', {
      exactTravelerCount: 13,
    });
    expect(selection).toMatchObject({
      guestCount: 13,
      guideRequired: true,
      estimateRequiresQuote: true,
      estimatedTotal: null,
      perPersonUsd: null,
    });
    expect(calculateBookingDeposit(selection.estimatedTotal)).toMatchObject({
      depositAmountUsd: null,
      paymentStatus: 'not_requested',
    });
  });

  it('keeps legacy 10+ values as a clearly marked minimum estimate', () => {
    expect(resolveBookingSelection(['jerash-half-day'], '10+')).toMatchObject({
      guestCount: 10,
      estimateIsMinimum: true,
      guideRequired: true,
    });
  });

  it('adds the Purple Tent upgrade per traveler', () => {
    expect(resolveBookingSelection(['jerash-half-day'], '2', {
      purpleTentSelected: true,
    })).toMatchObject({
      purpleTentCostUsd: PURPLE_TENT_PER_PERSON_USD * 2,
      estimatedTotal: 334,
    });
  });
});

describe('booking number generation', () => {
  it('uses BM-MMDDYY-NNNN format', () => {
    expect(generateBookingNumber(new Date('2026-01-09T00:00:00Z'), 42))
      .toBe('BM-010926-0042');
  });

  it('supports collision retries by generating a different suffix', () => {
    const date = new Date('2026-01-09T00:00:00Z');
    expect(generateBookingNumber(date, 42)).not.toBe(generateBookingNumber(date, 43));
  });
});