"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { ProfileAvatar } from "@/components/profile/profile-avatar";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";

function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const uploadAvatar = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    await fetch("/api/profile/avatar", { method: "POST", body: formData });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Signup failed");
      setLoading(false);
      return;
    }

    const signInResult = await signIn("credentials", {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
    });

    if (signInResult?.error) {
      setError("Account created! Please sign in with your email and password.");
      setLoading(false);
      router.push("/login");
      return;
    }

    if (avatarFile) {
      try {
        await uploadAvatar(avatarFile);
      } catch {
        /* avatar is optional — account still works */
      }
    }

    setLoading(false);
    router.push("/profile");
    router.refresh();
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl font-light tracking-wide mb-2">Create Account</h1>
        <p className="text-sm text-luxury-muted">Join the Calisstus luxury experience</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 text-center mb-6">{error}</div>
      )}

      <GoogleSignInButton mode="signup" />

      <form onSubmit={handleSubmit} className="space-y-6 mt-6">
        <div className="flex flex-col items-center gap-3 pb-2">
          <ProfileAvatar
            name={name || "You"}
            editable
            onFileSelect={setAvatarFile}
          />
          <p className="text-xs text-luxury-muted uppercase tracking-wider">Upload profile photo</p>
        </div>

        <Input
          id="name"
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="John Doe"
        />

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
          placeholder="Min 8 chars, uppercase & number"
        />

        <Button type="submit" className="w-full" loading={loading}>
          Create Account
        </Button>
      </form>

      <p className="text-center mt-8 text-sm text-luxury-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-gold hover:underline uppercase tracking-wider text-xs">
          Sign In
        </Link>
      </p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <Suspense fallback={<div className="animate-pulse text-luxury-muted">Loading...</div>}>
        <SignupForm />
      </Suspense>
    </div>
  );
}
