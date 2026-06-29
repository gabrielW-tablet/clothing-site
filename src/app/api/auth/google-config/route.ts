import { NextResponse } from "next/server";
import { getGoogleCredentials, isGoogleAuthEnabled } from "@/lib/auth";

export async function GET() {
  const { clientId } = getGoogleCredentials();

  return NextResponse.json({
    enabled: isGoogleAuthEnabled(),
    hasClientId: Boolean(clientId),
    clientIdPreview: clientId ? `${clientId.slice(0, 12)}...` : null,
    anyGmailCanSignIn:
      "Yes — any Google/Gmail account can sign in once GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET are set on Vercel and your Google OAuth app is Published (not Testing-only).",
    googleConsoleUrl: "https://console.cloud.google.com/apis/credentials",
    consentScreenUrl: "https://console.cloud.google.com/apis/credentials/consent",
  });
}

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
