import { randomInt } from "node:crypto";

/** Public booking reference. Database uniqueness plus router retries handle collisions. */
export function generateBookingNumber(
  date = new Date(),
  suffix = randomInt(0, 10_000),
): string {
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const yy = String(date.getUTCFullYear()).slice(-2);
  return `BM-${mm}${dd}${yy}-${String(suffix).padStart(4, "0")}`;
}