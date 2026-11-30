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
  const publicUrl = process.env.SITE_URL;
  if (publicUrl) return parsePublicOrigin("SITE_URL", publicUrl);
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercelHost ? parsePublicOrigin("VERCEL_PROJECT_PRODUCTION_URL", `https://${vercelHost}`) : "";
}

export const env = {
  isProduction: process.env.NODE_ENV === "production",
  publicAppOrigin: getPublicAppOrigin(),
  trustProxyHeaders: process.env.TRUST_PROXY_HEADERS === "true",
  mpgsGatewayUrl: process.env.MPGS_GATEWAY_URL ?? "",
  mpgsMerchantId: process.env.MPGS_MERCHANT_ID ?? "",
  mpgsApiUsername: process.env.MPGS_API_USERNAME ?? "",
  mpgsApiPassword: process.env.MPGS_API_PASSWORD ?? "",
  mpgsApiVersion: process.env.MPGS_API_VERSION ?? "",
  paymentCurrency: process.env.PAYMENT_CURRENCY ?? "",
};
