import { NextResponse } from "next/server";
import { getAuthOptions, isGoogleAuthEnabled } from "@/lib/auth";

export async function GET() {
  const hasDatabase = Boolean(process.env.DATABASE_URL?.trim());
  const hasNextAuthSecret = Boolean(process.env.NEXTAUTH_SECRET?.trim());
  const hasNextAuthUrl = Boolean(
    process.env.NEXTAUTH_URL?.trim() || process.env.VERCEL_URL?.trim()
  );
  const hasGoogleId = Boolean(process.env.GOOGLE_CLIENT_ID?.trim());
  const hasGoogleSecret = Boolean(process.env.GOOGLE_CLIENT_SECRET?.trim());
  const isPostgres = process.env.DATABASE_URL?.startsWith("postgres") ?? false;
  const onVercel = process.env.VERCEL === "1";

  const googleReady = isGoogleAuthEnabled();
  const signupReady = hasDatabase && hasNextAuthSecret;

  const missing: string[] = [];
  if (!hasDatabase) missing.push("DATABASE_URL");
  if (isPostgres && !process.env.DIRECT_URL?.trim() && onVercel) {
    missing.push("DIRECT_URL (or use Supabase pooler URL as DATABASE_URL — we auto-derive DIRECT_URL on build)");
  }
  if (!hasNextAuthSecret) missing.push("NEXTAUTH_SECRET");
  if (!hasNextAuthUrl) missing.push("NEXTAUTH_URL");
  if (!hasGoogleId) missing.push("GOOGLE_CLIENT_ID");
  if (!hasGoogleSecret) missing.push("GOOGLE_CLIENT_SECRET");

  return NextResponse.json({
    onVercel,
    signupReady,
    googleReady,
    missing,
    configTarget: onVercel ? "Vercel → Project → Settings → Environment Variables" : ".env file on your computer",
  });
}
