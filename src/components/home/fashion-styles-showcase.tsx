"use client";

import Link from "next/link";
import { HOME_PREVIEW_LIMIT, HOME_WEAR_SECTIONS } from "@/lib/fashion-images";

export function FashionStylesShowcase() {
  return (
    <section className="py-16 lg:py-24 page-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Preview</p>
          <h2 className="font-display text-3xl sm:text-4xl font-light">Featured Styles</h2>
          <p className="max-w-xl mx-auto text-sm text-luxury-muted mt-4">
            {HOME_PREVIEW_LIMIT} looks from each collection — visit Shop or Gallery for the full range.
          </p>
        </div>

        <div className="space-y-14 lg:space-y-16">
          {HOME_WEAR_SECTIONS.map((section) => (
            <div key={section.title}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl sm:text-2xl tracking-wide">{section.title}</h3>
                <Link
                  href={section.shop}
                  prefetch
                  className="text-xs uppercase tracking-widest text-gold hover:underline"
                >
                  View All in Shop →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
                {section.items.map((item) => (
                  <Link key={item.src} href={section.shop} prefetch className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden bg-surface-elevated luxury-shadow mb-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.label}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/10 transition-colors" />
                    </div>
                    <p className="text-[11px] uppercase tracking-wider text-luxury-muted group-hover:text-gold transition-colors line-clamp-2">
                      {item.label}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            prefetch
            className="inline-block text-xs uppercase tracking-widest text-gold border border-gold px-8 py-3 hover:bg-gold hover:text-white transition-colors"
          >
            Explore Full Shop
          </Link>
          <Link
            href="/gallery"
            prefetch
            className="inline-block text-xs uppercase tracking-widest text-luxury-black border border-page-dark/50 px-8 py-3 hover:border-gold hover:text-gold transition-colors"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
