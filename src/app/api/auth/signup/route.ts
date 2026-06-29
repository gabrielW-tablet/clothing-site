import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/lib/validations";
import { notifyNewAccount } from "@/lib/email";

function signupErrorMessage(error: unknown) {
  const text = error instanceof Error ? error.message : String(error);

  if (text.includes("connect") || text.includes("P1001") || text.includes("Can't reach database")) {
    return "Database connection failed. Add DATABASE_URL (Supabase) in Vercel Environment Variables, then redeploy.";
  }

  if (
    text.includes("does not exist") ||
    text.includes("P2021") ||
    text.includes("P1014") ||
    text.includes("no such table")
  ) {
    return "Database tables missing. Redeploy on Vercel so tables are created automatically.";
  }

  if (text.includes("Environment variable not found: DIRECT_URL")) {
    return "Add DIRECT_URL in Vercel (Supabase direct connection, port 5432), then redeploy.";
  }

  if (process.env.NODE_ENV === "development") {
    return `Signup failed: ${text}`;
  }

  return "Could not create account. Check Vercel env vars (DATABASE_URL, NEXTAUTH_SECRET) and redeploy.";
}

export async function POST(req: Request) {
  try {
    if (!process.env.DATABASE_URL?.trim()) {
      return NextResponse.json(
        {
          error:
            "Server database not configured. Add DATABASE_URL in Vercel Environment Variables and redeploy.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = signupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, password } = parsed.data;
    const email = parsed.data.email.trim().toLowerCase();

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
      select: { id: true, name: true, email: true, role: true },
    });

    await notifyNewAccount({ name, email });

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: signupErrorMessage(error) }, { status: 500 });
  }
}

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
