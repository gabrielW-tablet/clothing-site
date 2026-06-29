import { NextResponse } from "next/server";
import {
  getGoogleJavaScriptOrigins,
  getGoogleRedirectUri,
  getGoogleRedirectUris,
  getSiteUrl,
} from "@/lib/site-url";
import { isGoogleAuthEnabled } from "@/lib/auth";

export async function GET() {
  const siteUrl = getSiteUrl();
  const googleRedirectUri = getGoogleRedirectUri();

  return NextResponse.json({
    googleEnabled: isGoogleAuthEnabled(),
    siteUrl,
    googleRedirectUri,
    googleRedirectUris: getGoogleRedirectUris(),
    googleJavaScriptOrigins: getGoogleJavaScriptOrigins(),
    googleConsoleUrl: "https://console.cloud.google.com/apis/credentials",
    fixAccessBlocked: [
      "Open Google Cloud Console → Credentials",
      "Click your OAuth 2.0 Client ID (type: Web application)",
      "Authorized JavaScript origins — add each origin listed below",
      "Authorized redirect URIs — add each redirect URI listed below",
      "Click Save, wait 2–5 minutes, then try again",
      "Always open the site at http://localhost:3000 (not an IP address)",
    ],
  });
}
