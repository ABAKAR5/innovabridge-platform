// Shared between the NextAuth configuration and the `/admin` proxy guard.
// `getToken()` must read the exact same cookie name used by NextAuth, otherwise
// every admin request is treated as unauthenticated.
export const SESSION_COOKIE_NAME =
  process.env.NODE_ENV === "production"
    ? "__Secure-next-auth.session-token"
    : "next-auth.session-token";

export const SESSION_COOKIE_SECURE = process.env.NODE_ENV === "production";
