import { NextResponse } from "next/server";
import { getGoogleRedirectUri, getSiteUrl } from "@/lib/site-url";
import { isGoogleAuthEnabled } from "@/lib/auth";

export async function GET() {
  const siteUrl = getSiteUrl();
  const googleRedirectUri = getGoogleRedirectUri();

  return NextResponse.json({
    googleEnabled: isGoogleAuthEnabled,
    siteUrl,
    googleRedirectUri,
    googleConsoleUrl: "https://console.cloud.google.com/apis/credentials",
    instructions: [
      "Open Google Cloud Console → APIs & Services → Credentials",
      "Click your OAuth 2.0 Client ID (Web application)",
      "Under Authorized redirect URIs, click Add URI",
      `Paste exactly: ${googleRedirectUri}`,
      "Click Save — changes can take 1–5 minutes",
      "For Vercel, also add: https://YOUR-SITE.vercel.app/api/auth/callback/google",
    ],
  });
}
