/** Shared customer-facing service and policy copy. */
export const DRIVER_STATEMENT = 'All our drivers are professional English speakers';

export const CONTACT_HOURS = [
  '1:00 AM - 2:00 PM Jordan Time',
  '5:30 PM - 10:00 PM Jordan Time',
] as const;

export const CANCELLATION_POLICY = {
  minimumBooking: 'Minimum booking = 60% of tour cost',
  moreThanSeventyTwoHours: 'More than 72 hours before the tour = 50% refund',
  atOrWithinSeventyTwoHours: 'At or within 72 hours of the tour = 0% refund (non-refundable)',
} as const;

/** Payment schedule; intentionally separate from cancellation refund percentages. */
export const PAYMENT_POLICY = {
  upfrontDepositPercent: 60,
  remainingBalancePercent: 40,
  upfrontDeposit: 'Upfront deposit = 60% of the confirmed USD total',
  remainingBalance: 'Remaining balance = 40% of the confirmed USD total',
} as const;