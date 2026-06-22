"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [devToken, setDevToken] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const res = await fetch("/api/auth/reset-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error);
      return;
    }

    setMessage(data.message);
    if (data.resetToken) {
      setDevToken(data.resetToken);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: token || devToken, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error);
      return;
    }

    setMessage("Password reset successfully! You can now sign in.");
  };

  if (token || devToken) {
    return (
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl font-light tracking-wide mb-2">New Password</h1>
          <p className="text-sm text-luxury-muted">Enter your new password</p>
        </div>

        <form onSubmit={handleResetPassword} className="space-y-6">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 text-center">{error}</div>}
          {message && <div className="bg-green-50 text-green-600 text-sm p-3 text-center">{message}</div>}

          <PasswordInput
            id="password"
            label="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Min 8 chars, uppercase & number"
          />

          <Button type="submit" className="w-full" loading={loading}>
            Reset Password
          </Button>
        </form>

        {message && (
          <p className="text-center mt-6">
            <Link href="/login" className="text-gold hover:underline text-xs uppercase tracking-wider">
              Go to Sign In
            </Link>
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl font-light tracking-wide mb-2">Reset Password</h1>
        <p className="text-sm text-luxury-muted">We&apos;ll send you a reset link</p>
      </div>

      <form onSubmit={handleRequestReset} className="space-y-6">
        {error && <div className="bg-red-50 text-red-600 text-sm p-3 text-center">{error}</div>}
        {message && (
          <div className="bg-green-50 text-green-600 text-sm p-3 text-center">
            {message}
            {devToken && (
              <p className="mt-2">
                <Link
                  href={`/reset-password?token=${devToken}`}
                  className="text-gold hover:underline"
                >
                  Click here to reset your password
                </Link>
              </p>
            )}
          </div>
        )}

        <Input
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
        />

        <Button type="submit" className="w-full" loading={loading}>
          Send Reset Link
        </Button>
      </form>

      <p className="text-center mt-8 text-sm text-luxury-muted">
        <Link href="/login" className="text-gold hover:underline uppercase tracking-wider text-xs">
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <Suspense fallback={<div className="animate-pulse text-luxury-muted">Loading...</div>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
