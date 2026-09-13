/**
 * Returns the original client address reported by the Replit proxy.
 * The form never supplies this value; it is derived only from the request.
 */
export function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}