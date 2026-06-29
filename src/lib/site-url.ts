/** Base URL for NextAuth callbacks — no trailing slash. */
export function getSiteUrl() {
  const fromEnv = process.env.NEXTAUTH_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;

  return "http://localhost:3000";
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

export function isProductionDeploy() {
  return process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
}
