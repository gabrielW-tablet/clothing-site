"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/utils";

type ContactFormProps = {
  defaultSubject?: string;
};

export function ContactForm({ defaultSubject = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMsg("");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        message,
        subject: subject || undefined,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setStatus("error");
      setErrorMsg(data.error || "Failed to send message.");
      return;
    }

    setStatus("success");
    setName("");
    setEmail("");
    setSubject(defaultSubject);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-luxury-muted">
          Your Name
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-page-dark/50 bg-surface-elevated px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="Your full name"
        />
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-luxury-muted">
          Your Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-page-dark/50 bg-surface-elevated px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-luxury-muted">
          Subject (optional)
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full border border-page-dark/50 bg-surface-elevated px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          placeholder="Order inquiry, styling help..."
        />
      </div>
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-luxury-muted">
          Message
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-page-dark/50 bg-surface-elevated px-4 py-3 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold resize-none"
          placeholder="How can we help you?"
        />
      </div>

      {status === "success" && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-200 px-4 py-3">
          Message sent! A notification was delivered to {CONTACT_EMAIL}. We will reply to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3">
          {errorMsg}{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-gold">
            Email us directly
          </a>
        </p>
      )}

      <Button type="submit" className="w-full" loading={loading}>
        Send Message to Gmail
      </Button>
      <p className="text-[11px] text-luxury-muted text-center">
        Messages go directly to {CONTACT_EMAIL}
      </p>
    </form>
  );
}
