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
  sessionSecret: required("SESSION_SECRET"),
  publicAppOrigin: getPublicAppOrigin(),
  trustProxyHeaders: process.env.TRUST_PROXY_HEADERS === "true",
  authEnabled: Boolean(process.env.OIDC_CLIENT_ID || process.env.REPL_ID),
  // OIDC_* makes the deployment portable; the REPL_* names preserve the
  // existing Replit Auth configuration while the app remains hosted there.
  oidcClientId: process.env.OIDC_CLIENT_ID ?? process.env.REPL_ID ?? "",
  issuerUrl:
    process.env.OIDC_ISSUER_URL ??
    process.env.ISSUER_URL ??
    "https://replit.com/oidc",
  ownerUnionId: process.env.OWNER_UNION_ID ?? "",
};
