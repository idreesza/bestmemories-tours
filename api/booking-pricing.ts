import { TRPCError } from '@trpc/server';
import { groupTotal, tours } from '../src/data/tours';

const comboCatalog = [
  {
    id: 'combo-best-jordan',
    title: 'Best of Jordan — 3 Days',
    basePrice: 550,
    conflictingTourId: 'classical-jordan-3day',
  },
  {
    id: 'combo-adventure',
    title: 'Adventure Seeker — 2 Days',
    basePrice: 300,
    conflictingTourId: 'petra-wadi-rum-2day',
  },
  {
    id: 'combo-complete',
    title: 'Complete Jordan — 4 Days',
    basePrice: 600,
    conflictingTourId: 'complete-jordan-4day',
  },
];

function priceForGroup(basePrice: number, count: number): number {
  if (count <= 4) return Math.ceil(groupTotal(basePrice, count as 1 | 2 | 3 | 4));
  return Math.ceil(groupTotal(basePrice, 4) + (count - 4) * basePrice * 0.6);
}

export const GUIDE_COST_JD = 120;
export const PURPLE_TENT_PER_PERSON_USD = 95;

export interface BookingPricingOptions {
  exactTravelerCount?: number;
  guideSelected?: boolean;
  purpleTentSelected?: boolean;
}

export function resolveTravelerCount(
  travelerValue: string,
  exactTravelerCount?: number,
): { count: number; isMinimum: boolean } {
  // "10+" is retained for drafts/bookings created by the previous UI.
  if (travelerValue === '10+') return { count: 10, isMinimum: true };
  if (travelerValue === '11+') {
    if (!Number.isInteger(exactTravelerCount) || exactTravelerCount! < 11 || exactTravelerCount! > 100) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Enter the exact number of travelers (11–100).',
      });
    }
    return { count: exactTravelerCount!, isMinimum: false };
  }
  const count = Number(travelerValue);
  if (!Number.isInteger(count) || count < 1 || count > 10) {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Invalid traveler count.' });
  }
  return { count, isMinimum: false };
}

export function resolveBookingSelection(
  ids: string[],
  travelerValue: string,
  options: BookingPricingOptions = {},
) {
  const traveler = resolveTravelerCount(travelerValue, options.exactTravelerCount);
  const count = traveler.count;
  if (new Set(ids).size !== ids.length) {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Duplicate tour selection.' });
  }
  const conflictingCombo = comboCatalog.find(
    (combo) => ids.includes(combo.id) && ids.includes(combo.conflictingTourId),
  );
  if (conflictingCombo) {
    throw new TRPCError({
      code: 'BAD_REQUEST',
      message: 'A recommended combo cannot be selected with its matching tour.',
    });
  }

  let requiresQuote = false;
  let total = 0;
  const labels = ids.map((id) => {
    const combo = comboCatalog.find((item) => item.id === id);
    if (combo) {
      if (count >= 3) requiresQuote = true;
      total += priceForGroup(combo.basePrice, count);
      return combo.title;
    }
    const tour = tours.find((item) => item.id === id);
    if (!tour) {
      throw new TRPCError({ code: 'BAD_REQUEST', message: 'Invalid tour selection.' });
    }
    if (tour.groupPricingOnRequest && count >= 3) requiresQuote = true;
    total += priceForGroup(tour.price, count);
    return tour.title;
  });
  // All groups of 11+ require staff pricing, even when an exact operational
  // headcount is supplied. Known add-ons must not turn this into an estimate.
  if (travelerValue === '11+' || count >= 11) requiresQuote = true;

  const guideRequired = count >= 8;
  const guideSelected = guideRequired || Boolean(options.guideSelected);
  const purpleTentCostUsd = options.purpleTentSelected
    ? PURPLE_TENT_PER_PERSON_USD * count
    : 0;
  const toursTotalUsd = requiresQuote ? null : total;
  const estimatedTotal = toursTotalUsd == null ? null : toursTotalUsd + purpleTentCostUsd;

  return {
    labels,
    guestCount: count,
    toursTotalUsd,
    purpleTentCostUsd,
    guideSelected,
    guideRequired,
    guideCostJd: guideSelected ? GUIDE_COST_JD : 0,
    perPersonUsd: estimatedTotal == null ? null : Math.ceil(estimatedTotal / count),
    guidePerPersonJd: guideSelected ? Math.ceil((GUIDE_COST_JD / count) * 100) / 100 : 0,
    estimatedTotal,
    estimateIsMinimum: traveler.isMinimum,
    estimateRequiresQuote: requiresQuote,
  };
}