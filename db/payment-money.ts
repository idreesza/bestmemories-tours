export const MAX_PAYMENT_CENTS = 999_999_999_999;

/**
 * Parse a positive decimal amount using decimal-string arithmetic and round
 * half-up to the nearest cent. Returns null for malformed or unsafe values.
 */
export function moneyToCents(value: string | number): number | null {
  const raw = typeof value === "number" ? String(value) : value.trim();
  if (!raw || raw.length > 32) return null;

  const match = /^(\d+)(?:\.(\d+))?$/.exec(raw);
  if (!match) return null;

  const dollars = Number(match[1]);
  if (!Number.isSafeInteger(dollars)) return null;

  const fraction = match[2] ?? "";
  const firstTwoDigits = Number((fraction.slice(0, 2) + "00").slice(0, 2));
  let cents = dollars * 100 + firstTwoDigits;
  if (fraction.length > 2 && fraction[2] >= "5") cents += 1;

  return Number.isSafeInteger(cents) && cents <= MAX_PAYMENT_CENTS
    ? cents
    : null;
}

export function minimumDepositCents(totalCents: number): number {
  return Math.ceil(totalCents / 5);
}

export function isValidDepositAmount(
  totalCents: number,
  amountPaidCents: number,
): boolean {
  return (
    Number.isSafeInteger(totalCents) &&
    Number.isSafeInteger(amountPaidCents) &&
    totalCents > 0 &&
    totalCents <= MAX_PAYMENT_CENTS &&
    amountPaidCents >= minimumDepositCents(totalCents) &&
    amountPaidCents <= totalCents
  );
}

export function centsToMoney(cents: number): string {
  return (cents / 100).toFixed(2);
}
