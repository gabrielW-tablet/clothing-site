/** Base URL for NextAuth callbacks — no trailing slash. */
export function getSiteUrl() {
  const url = process.env.NEXTAUTH_URL?.trim() || "http://localhost:3000";
  return url.replace(/\/$/, "");
}

export function getGoogleRedirectUri() {
  return `${getSiteUrl()}/api/auth/callback/google`;
}
