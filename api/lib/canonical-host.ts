function hostnameFromHeader(value?: string): string {
  const firstValue = value?.split(",", 1)[0]?.trim();
  if (!firstValue) return "";

  try {
    return new URL(`http://${firstValue}`).hostname.toLowerCase();
  } catch {
    return "";
  }
}

interface CanonicalRedirectInput {
  requestUrl: string;
  method: string;
  canonicalOrigin: string;
  hostHeader?: string;
  forwardedHostHeader?: string;
}

/**
 * Redirects the www alias to the configured apex canonical origin.
 * The destination is always built from the trusted configured origin, never
 * from a request header.
 */
export function getCanonicalHostRedirect({
  requestUrl,
  method,
  canonicalOrigin,
  hostHeader,
  forwardedHostHeader,
}: CanonicalRedirectInput): string | null {
  if (!canonicalOrigin || !["GET", "HEAD"].includes(method.toUpperCase())) {
    return null;
  }

  const canonicalUrl = new URL(canonicalOrigin);
  if (canonicalUrl.hostname.toLowerCase().startsWith("www.")) {
    return null;
  }

  const request = new URL(requestUrl);
  const wwwAlias = `www.${canonicalUrl.hostname.toLowerCase()}`;
  const requestHosts = [
    request.hostname.toLowerCase(),
    hostnameFromHeader(hostHeader),
    hostnameFromHeader(forwardedHostHeader),
  ];

  if (!requestHosts.includes(wwwAlias)) {
    return null;
  }

  return new URL(`${request.pathname}${request.search}`, `${canonicalUrl.origin}/`).toString();
}