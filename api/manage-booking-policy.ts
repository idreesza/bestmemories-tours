export type ManagedPaymentStatus =
  | 'not_requested'
  | 'deposit_pending'
  | 'deposit_paid'
  | 'paid'
  | 'refunded'
  | 'partially_refunded';

/** Paid or confirmed commercial terms must be changed by staff, never by a public form. */
export function requiresAmendmentReview(
  bookingStatus: string,
  paymentStatus: ManagedPaymentStatus,
): boolean {
  return bookingStatus === 'confirmed'
    || bookingStatus === 'cancelled'
    || bookingStatus === 'cancellation_requested'
    || !['not_requested', 'deposit_pending'].includes(paymentStatus);
}

export function cancellationRequestState() {
  return {
    cancellationStatus: 'cancellation_requested' as const,
  };
}