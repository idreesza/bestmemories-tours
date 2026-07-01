export const Session = {
  cookieName: "bm_session",
  maxAgeMs: 365 * 24 * 60 * 60 * 1000,
} as const;

export const ErrorMessages = {
  unauthenticated: "Authentication required",
  insufficientRole: "Insufficient permissions",
} as const;

export const Paths = {
  login: "/login",
  apiLogin: "/api/login",
  oauthCallback: "/api/oauth/callback",
} as const;
