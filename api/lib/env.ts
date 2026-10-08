import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

function parsePublicOrigin(name: string, value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} must be an absolute HTTPS URL`);
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    (url.pathname !== "/" && url.pathname !== "") ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      `${name} must be an absolute HTTPS origin without credentials, path, query, or fragment`,
    );
  }

  return url.origin;
}

function getPublicAppOrigin(): string {
  const publicAppUrl = process.env.PUBLIC_APP_URL;
  const canonicalOrigin = process.env.CANONICAL_ORIGIN;

  if (!publicAppUrl && !canonicalOrigin) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing required environment variable: PUBLIC_APP_URL (or CANONICAL_ORIGIN)",
      );
    }
    return "";
  }

  const publicOrigin = publicAppUrl
    ? parsePublicOrigin("PUBLIC_APP_URL", publicAppUrl)
    : "";
  const canonical = canonicalOrigin
    ? parsePublicOrigin("CANONICAL_ORIGIN", canonicalOrigin)
    : "";
  if (publicOrigin && canonical && publicOrigin !== canonical) {
    throw new Error("PUBLIC_APP_URL and CANONICAL_ORIGIN must match when both are set");
  }
  return publicOrigin || canonical;
}

export const env = {
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL"),
  clerkSecretKey: required("CLERK_SECRET_KEY"),
  clerkPublishableKey: required("CLERK_PUBLISHABLE_KEY"),
  publicAppOrigin: getPublicAppOrigin(),
  trustProxyHeaders: process.env.TRUST_PROXY_HEADERS === "true",
  ownerUnionId: process.env.OWNER_UNION_ID ?? "",
  mpgsGatewayUrl: process.env.MPGS_GATEWAY_URL ?? "",
  mpgsMerchantId: process.env.MPGS_MERCHANT_ID ?? "",
  mpgsApiUsername: process.env.MPGS_API_USERNAME ?? "",
  mpgsApiPassword: process.env.MPGS_API_PASSWORD ?? "",
  mpgsApiVersion: process.env.MPGS_API_VERSION ?? "",
  paymentCurrency: process.env.PAYMENT_CURRENCY ?? "",
};
