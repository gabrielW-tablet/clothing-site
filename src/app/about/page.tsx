import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HERO_SLIDES } from "@/lib/fashion-images";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/utils";
export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_NAME} — premium luxury fashion for every generation.`,
};

export default function AboutPage() {
  return (
    <div className="bg-page min-h-screen">
      <div className="relative h-[40vh] min-h-[280px] bg-luxury-black overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_SLIDES[0]?.src ?? "/collections/gallery-1.jpg"}
          alt="Calisstus luxury fashion"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-60"
        />        <div className="absolute inset-0 bg-luxury-black/50" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Our Story</p>
          <h1 className="font-display text-4xl sm:text-5xl font-light">About Calisstus</h1>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="bg-surface-elevated border border-page-dark/40 p-8 lg:p-12 luxury-shadow space-y-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-light mb-4">Who We Are</h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              {SITE_NAME} is a premium luxury fashion house inspired by music-star culture.
              We curate senator suits, agbada, ankara, and contemporary street-luxe for Children,
              Teenagers, Youths, and Adults — each collection with its own distinct design language.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-light mb-4">Our Vision</h2>
            <p className="text-sm text-luxury-muted leading-relaxed">
              To deliver world-class fashion that feels personal, bold, and timeless. From playful
              children&apos;s Ankara to mature adult couture, every piece is crafted to make you
              dress like a star.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {[
              { label: "Children", desc: "Colorful & playful" },
              { label: "Teenagers", desc: "Trendy & bold" },
              { label: "Youths", desc: "Energetic & fresh" },
              { label: "Adults", desc: "Elegant & luxurious" },
            ].map((item) => (
              <div key={item.label} className="bg-page border border-page-dark/30 p-4 text-center">
                <p className="text-xs uppercase tracking-widest text-gold mb-1">{item.label}</p>
                <p className="text-[11px] text-luxury-muted">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/shop" prefetch>
              <Button>Shop Collection</Button>
            </Link>
            <Link href="/contact" prefetch>
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
          <p className="text-xs text-luxury-muted pt-4 border-t border-page-dark/30">
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
