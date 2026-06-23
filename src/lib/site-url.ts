/** Base URL for NextAuth callbacks — no trailing slash. */
export function getSiteUrl() {
  const url = process.env.NEXTAUTH_URL?.trim() || "http://localhost:3000";
  return url.replace(/\/$/, "");
}

export function getGoogleRedirectUri() {
  return `${getSiteUrl()}/api/auth/callback/google`;
}

/** All URIs to register in Google Console → Authorized redirect URIs */
export function getGoogleRedirectUris() {
  const primary = getGoogleRedirectUri();
  const uris = new Set([
    "http://localhost:3000/api/auth/callback/google",
    "http://127.0.0.1:3000/api/auth/callback/google",
    primary,
  ]);
  return [...uris];
}

export function getGoogleJavaScriptOrigins() {
  const origins = new Set(["http://localhost:3000", "http://127.0.0.1:3000"]);
  const siteUrl = getSiteUrl();
  if (siteUrl.startsWith("http")) origins.add(siteUrl);
  return [...origins];
}
