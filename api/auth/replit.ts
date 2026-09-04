import type { Context } from "hono";
import { getCookie, setCookie, deleteCookie } from "hono/cookie";
import * as client from "openid-client";
import * as cookie from "cookie";
import { env } from "../lib/env";
import { getSessionCookieOptions } from "../lib/cookies";
import { Session, Paths } from "@contracts/constants";
import { Errors } from "@contracts/errors";
import { signSessionToken, verifySessionToken } from "./session";
import { findUserByUnionId, upsertUser } from "../queries/users";

let oidcConfig: client.Configuration | undefined;
let oidcConfigFetchedAt = 0;
const CONFIG_TTL_MS = 60 * 60 * 1000;

async function getOidcConfig(): Promise<client.Configuration> {
  if (!env.authEnabled || !env.oidcClientId) {
    throw Errors.forbidden("Authentication is disabled.");
  }
  if (!oidcConfig || Date.now() - oidcConfigFetchedAt > CONFIG_TTL_MS) {
    oidcConfig = await client.discovery(new URL(env.issuerUrl), env.oidcClientId);
    oidcConfigFetchedAt = Date.now();
  }
  return oidcConfig;
}

function getRequestHost(c: Context): string {
  if (env.trustProxyHeaders) {
    const forwardedHost = c.req.header("x-forwarded-host");
    if (forwardedHost) return forwardedHost;
  }
  return c.req.header("host") || "";
}

function getRequestOrigin(c: Context): string {
  if (env.publicAppOrigin) return env.publicAppOrigin;

  const requestUrl = new URL(c.req.url);
  if (!env.trustProxyHeaders) return requestUrl.origin;

  const protocol = c.req.header("x-forwarded-proto")?.split(",")[0]?.trim();
  const host = getRequestHost(c);
  if ((protocol !== "http" && protocol !== "https") || !host) {
    return requestUrl.origin;
  }

  try {
    return new URL(`${protocol}://${host}`).origin;
  } catch {
    return requestUrl.origin;
  }
}

const VERIFIER_COOKIE = "oidc_verifier";
const STATE_COOKIE = "oidc_state";

export function createLoginHandler() {
  return async (c: Context) => {
    if (!env.authEnabled) {
      return c.json({ error: "Authentication is disabled." }, 404);
    }
    const config = await getOidcConfig();
    const redirectUri = `${getRequestOrigin(c)}${Paths.oauthCallback}`;

    const codeVerifier = client.randomPKCECodeVerifier();
    const codeChallenge =
      await client.calculatePKCECodeChallenge(codeVerifier);
    const state = client.randomState();

    const authUrl = client.buildAuthorizationUrl(config, {
      redirect_uri: redirectUri,
      scope: "openid email profile offline_access",
      prompt: "login consent",
      code_challenge: codeChallenge,
      code_challenge_method: "S256",
      state,
    });

    const opts = getSessionCookieOptions(c.req.raw.headers);
    setCookie(c, VERIFIER_COOKIE, codeVerifier, { ...opts, maxAge: 600 });
    setCookie(c, STATE_COOKIE, state, { ...opts, maxAge: 600 });

    return c.redirect(authUrl.href, 302);
  };
}

export function createOAuthCallbackHandler() {
  return async (c: Context) => {
    if (!env.authEnabled) {
      return c.json({ error: "Authentication is disabled." }, 404);
    }
    const error = c.req.query("error");
    if (error) {
      return c.redirect("/", 302);
    }

    const codeVerifier = getCookie(c, VERIFIER_COOKIE);
    const expectedState = getCookie(c, STATE_COOKIE);
    if (!codeVerifier || !expectedState) {
      return c.redirect(Paths.apiLogin, 302);
    }

    try {
      const config = await getOidcConfig();
      const url = new URL(c.req.url);
      const currentUrl = new URL(
        `${getRequestOrigin(c)}${Paths.oauthCallback}${url.search}`,
      );

      const tokens = await client.authorizationCodeGrant(config, currentUrl, {
        pkceCodeVerifier: codeVerifier,
        expectedState,
      });

      const claims = tokens.claims();
      if (!claims?.sub) {
        throw new Error("Missing sub claim in ID token");
      }

      const firstName = (claims.first_name as string | undefined) ?? "";
      const lastName = (claims.last_name as string | undefined) ?? "";
      const email = (claims.email as string | undefined) ?? null;
      const name =
        [firstName, lastName].filter(Boolean).join(" ") || email || "Guest";

      await upsertUser({
        unionId: claims.sub,
        name,
        email,
        avatar: (claims.profile_image_url as string | undefined) ?? null,
        lastSignInAt: new Date(),
      });

      const token = await signSessionToken({
        unionId: claims.sub,
        clientId: env.oidcClientId,
      });

      const cookieOpts = getSessionCookieOptions(c.req.raw.headers);
      deleteCookie(c, VERIFIER_COOKIE, { path: "/" });
      deleteCookie(c, STATE_COOKIE, { path: "/" });
      setCookie(c, Session.cookieName, token, {
        ...cookieOpts,
        maxAge: Session.maxAgeMs / 1000,
      });

      return c.redirect("/", 302);
    } catch (err) {
      console.error("[OAuth] Callback failed", err);
      return c.json({ error: "OAuth callback failed" }, 500);
    }
  };
}

export async function authenticateRequest(headers: Headers) {
  if (!env.authEnabled) return undefined;
  const cookies = cookie.parse(headers.get("cookie") || "");
  const token = cookies[Session.cookieName];
  if (!token) {
    throw Errors.forbidden("Invalid authentication token.");
  }
  const claim = await verifySessionToken(token);
  if (!claim) {
    throw Errors.forbidden("Invalid authentication token.");
  }
  const user = await findUserByUnionId(claim.unionId);
  if (!user) {
    throw Errors.forbidden("User not found. Please re-login.");
  }
  return user;
}
