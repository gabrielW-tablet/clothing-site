"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const authError = searchParams.get("error");
  const displayError =
    error ||
    (authError === "OAuthAccountNotLinked"
      ? "This email is already registered. Please sign in with your password."
      : authError === "OAuthSignin" || authError === "Configuration"
        ? "Google sign-in failed. Check GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and NEXTAUTH_URL in Vercel."
        : authError === "AccessDenied"
          ? "Google sign-in was cancelled or denied."
          : authError === "Callback"
            ? "Google sign-in callback failed. Add your Vercel URL to Google Console redirect URIs."
            : authError
              ? "Sign in failed. Please try again."
              : "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
      return;
    }

    const callbackUrl = searchParams.get("callbackUrl") || "/profile";
    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl font-light tracking-wide mb-2">Welcome Back</h1>
        <p className="text-sm text-luxury-muted">Sign in to your Calisstus account</p>
      </div>

      {displayError && (
        <div className="bg-red-50 text-red-600 text-sm p-3 text-center mb-6">{displayError}</div>
      )}

      <GoogleSignInButton mode="signin" />

      <form onSubmit={handleSubmit} className="space-y-6 mt-6">
        <Input
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
        />

        <PasswordInput
          id="password"
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
        />

        <div className="text-right">
          <Link href="/reset-password" className="text-xs text-gold hover:underline uppercase tracking-wider">
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" className="w-full" loading={loading}>
          Sign In
        </Button>
      </form>

      <p className="text-center mt-8 text-sm text-luxury-muted">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-gold hover:underline uppercase tracking-wider text-xs">
          Create Account
        </Link>
      </p>

      <div className="mt-8 p-4 bg-gray-50 text-xs text-luxury-muted">
        <p className="font-medium mb-1">Demo Accounts:</p>
        <p>Admin: admin@callistus.com / Admin@123</p>
        <p>Customer: customer@callistus.com / Customer@123</p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <Suspense fallback={<div className="animate-pulse text-luxury-muted">Loading...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
