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

export function resolveBookingSelection(ids: string[], travelerValue: string) {
  const count = travelerValue === '10+' ? 10 : Number(travelerValue);
  if (!Number.isInteger(count) || count < 1 || count > 10) {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Invalid traveler count.' });
  }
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

  return {
    labels,
    estimatedTotal: requiresQuote ? null : total,
    estimateIsMinimum: travelerValue === '10+',
    estimateRequiresQuote: requiresQuote,
  };
}