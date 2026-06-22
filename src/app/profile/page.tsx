"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PageLoading } from "@/components/ui/loading";
import { ProfileAvatar } from "@/components/profile/profile-avatar";
import type { UserProfile } from "@/types";
import { Trash2 } from "lucide-react";

async function fetchProfile(): Promise<UserProfile | { error: string }> {
  const res = await fetch("/api/profile");
  const text = await res.text();

  if (!text) {
    return { error: "Empty response from server" };
  }

  try {
    const data = JSON.parse(text);
    if (!res.ok) return { error: data.error || "Failed to load profile" };
    return data as UserProfile;
  } catch {
    return { error: "Could not read profile data. Please refresh the page." };
  }
}

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const userId = session?.user?.id;
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
  });

  const applyProfile = useCallback((data: UserProfile) => {
    setProfile(data);
    setForm({
      name: data.name || "",
      phone: data.phone || "",
      address: data.address || "",
      city: data.city || "",
      country: data.country || "",
      postalCode: data.postalCode || "",
    });
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/profile");
    }
  }, [status, router]);

  // Load profile once per user — do NOT refetch when session name/image updates after save
  useEffect(() => {
    if (!userId) return;

    let cancelled = false;
    setLoading(true);

    fetchProfile().then((data) => {
      if (cancelled) return;

      if ("error" in data) {
        setError(data.error);
        setLoading(false);
        return;
      }

      applyProfile(data);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [userId, applyProfile]);

  const syncSession = async (data: { name?: string; image?: string | null }) => {
    try {
      await update({
        ...(data.name ? { name: data.name } : {}),
        ...(data.image ? { image: data.image } : {}),
      });
    } catch {
      /* profile saved; session sync is optional */
    }
  };

  const handleAvatarUpload = async (file: File) => {
    setUploading(true);
    setError("");
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/profile/avatar", {
      method: "POST",
      body: formData,
    });

    const text = await res.text();
    let data: UserProfile & { error?: string };
    try {
      data = text ? JSON.parse(text) : { error: "Upload failed" };
    } catch {
      setUploading(false);
      setError("Upload failed. Please try again.");
      return;
    }

    setUploading(false);

    if (!res.ok) {
      setError(data.error || "Failed to upload photo");
      return;
    }

    applyProfile(data);
    await syncSession({ image: data.image });
    setMessage("Profile photo updated");
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const text = await res.text();
    let data: UserProfile & { error?: string };
    try {
      data = text ? JSON.parse(text) : { error: "Save failed" };
    } catch {
      setSaving(false);
      setError("Save failed. Please try again.");
      return;
    }

    setSaving(false);

    if (!res.ok) {
      setError(data.error || "Failed to update profile");
      return;
    }

    applyProfile(data);
    await syncSession({ name: data.name, image: data.image });
    setMessage("Profile updated successfully");
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;

    const res = await fetch("/api/profile", { method: "DELETE" });
    if (res.ok) {
      signOut({ callbackUrl: "/" });
    }
  };

  if (status === "loading" || loading) return <PageLoading />;

  if (!session) return null;

  const displayName = profile?.name || session.user?.name || "Your Profile";
  const displayEmail = profile?.email || session.user?.email || "";
  const displayRole = profile?.role || session.user?.role || "CUSTOMER";
  const displayImage = profile?.image || session.user?.image;

  return (
    <div className="bg-page min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex items-center gap-5 sm:gap-6 mb-10">
          <ProfileAvatar
            name={displayName}
            image={displayImage}
            size="xl"
            editable
            uploading={uploading}
            onFileSelect={handleAvatarUpload}
          />
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-light tracking-wide truncate">
              {displayName}
            </h1>
            <p className="text-sm text-luxury-muted mt-1 truncate">{displayEmail}</p>
            <span className="inline-block mt-2 text-[10px] uppercase tracking-[0.25em] text-gold font-medium">
              {displayRole}
            </span>
          </div>
        </div>

        <form onSubmit={handleUpdate} className="space-y-6">
          <h2 className="text-xs uppercase tracking-[0.25em] text-gold font-medium border-b border-page-dark/30 pb-4">
            Profile Information
          </h2>

          {message && <div className="bg-green-50 text-green-700 text-sm p-3">{message}</div>}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3">
              {error}
              {!profile && (
                <Link href="/login" className="block mt-2 text-gold underline text-xs uppercase tracking-wider">
                  Sign in again
                </Link>
              )}
            </div>
          )}

          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input label="Email" value={displayEmail} disabled />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Your phone number"
          />
          <Input
            label="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            placeholder="Street address"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="City"
            />
            <Input
              label="Postal Code"
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              placeholder="Postal code"
            />
          </div>
          <Input
            label="Country"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="Country"
          />

          <Button type="submit" loading={saving}>
            Save Changes
          </Button>
        </form>

        <div className="mt-16 pt-8 border-t border-page-dark/30">
          <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-red-600 mb-4">
            Danger Zone
          </h2>
          <p className="text-sm text-luxury-muted mb-4">
            Permanently delete your account and all associated data.
          </p>
          <Button variant="danger" onClick={handleDelete}>
            <Trash2 size={16} className="mr-2" /> Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}
