import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Mail, MapPin, Clock } from "lucide-react";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/utils";

const ContactForm = dynamic(
  () => import("@/components/contact/contact-form").then((m) => m.ContactForm),
  {
    loading: () => (
      <div className="space-y-4 animate-pulse">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-12 bg-page-dark/20" />
        ))}
        <div className="h-11 w-full bg-page-dark/30" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${SITE_NAME} for orders, styling advice, and luxury fashion inquiries.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20 bg-page min-h-screen">
      <div className="text-center mb-12 lg:mb-16">
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Get in Touch</p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Contact Us</h1>
        <p className="max-w-lg mx-auto text-sm text-luxury-muted leading-relaxed">
          Send a message directly to our Gmail — you&apos;ll get an email confirmation and we&apos;ll reply within 24–48 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="space-y-8">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-gold/10 text-gold flex-shrink-0">
              <Mail size={22} />
            </div>
            <div>
              <h2 className="text-sm uppercase tracking-widest font-medium mb-2">Gmail</h2>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-gold hover:underline text-sm sm:text-base break-all"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="text-xs text-luxury-muted mt-2">Order inquiries &amp; messages arrive here instantly</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 bg-gold/10 text-gold flex-shrink-0">
              <Clock size={22} />
            </div>
            <div>
              <h2 className="text-sm uppercase tracking-widest font-medium mb-2">Business Hours</h2>
              <p className="text-sm text-luxury-muted">Monday – Friday: 9:00 AM – 6:00 PM</p>
              <p className="text-sm text-luxury-muted">Saturday: 10:00 AM – 4:00 PM</p>
              <p className="text-sm text-luxury-muted">Sunday: Closed</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 bg-gold/10 text-gold flex-shrink-0">
              <MapPin size={22} />
            </div>
            <div>
              <h2 className="text-sm uppercase tracking-widest font-medium mb-2">Luxury Houses</h2>
              <p className="text-sm text-luxury-muted leading-relaxed">
                Inspired by the world&apos;s finest fashion — Gucci, Dolce &amp; Gabbana, Balenciaga,
                Fendi, Louis Vuitton, Prada, Versace, Chanel, and Dior — curated for Calisstus Luxury Fashion.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-page-dark/40 p-8 lg:p-10 luxury-shadow bg-surface-elevated">
          <h2 className="text-sm uppercase tracking-widest font-medium mb-6">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
