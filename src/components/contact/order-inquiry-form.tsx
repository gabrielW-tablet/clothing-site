"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/utils";
import { Mail } from "lucide-react";

type OrderInquiryFormProps = {
  productName: string;
  productSlug: string;
  price: number;
  defaultSize?: string;
  defaultColor?: string;
  defaultQuantity?: number;
};

export function OrderInquiryForm({
  productName,
  productSlug,
  price,
  defaultSize = "",
  defaultColor = "",
  defaultQuantity = 1,
}: OrderInquiryFormProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMsg("");

    const res = await fetch("/api/order-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone: phone || undefined,
        message: message || undefined,
        productName,
        productSlug,
        size: defaultSize || undefined,
        color: defaultColor || undefined,
        quantity: defaultQuantity,
        price,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setStatus("error");
      setErrorMsg(data.error || "Failed to send inquiry.");
      return;
    }

    setStatus("success");
  };

  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)} className="flex-1">
        <Mail size={16} className="mr-2" />
        Order via Email
      </Button>
    );
  }

  return (
    <div className="mt-6 border border-page-dark/40 p-6 bg-surface-elevated luxury-shadow">
      <h3 className="text-sm uppercase tracking-widest font-medium mb-4">Order via Email</h3>
      <p className="text-xs text-luxury-muted mb-4">
        Send an order request for <strong>{productName}</strong> directly to our Gmail. You will get a confirmation email.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          required
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-page-dark/50 px-4 py-3 text-sm focus:border-gold focus:outline-none"
        />
        <input
          type="email"
          required
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-page-dark/50 px-4 py-3 text-sm focus:border-gold focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone (optional)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border border-page-dark/50 px-4 py-3 text-sm focus:border-gold focus:outline-none"
        />
        <textarea
          rows={3}
          placeholder="Any special requests?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-page-dark/50 px-4 py-3 text-sm focus:border-gold focus:outline-none resize-none"
        />

        {status === "success" && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 px-4 py-3">
            Order inquiry sent! We will contact you at {email} soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
            {errorMsg}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">Email directly</a>
          </p>
        )}

        <div className="flex gap-3">
          <Button type="submit" loading={loading} className="flex-1">
            Send Order to Gmail
          </Button>
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
