import NextAuth from "next-auth";
import { getAuthOptions } from "@/lib/auth";

const handler = NextAuth(getAuthOptions());

export { handler as GET, handler as POST };

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
