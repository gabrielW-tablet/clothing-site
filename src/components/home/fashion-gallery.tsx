"use client";

import Link from "next/link";
import { WEAR_SECTIONS } from "@/lib/fashion-images";

export function FashionGallery() {
  return (
    <section className="py-16 lg:py-24 bg-luxury-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        {WEAR_SECTIONS.map((section) => (
          <div key={section.title}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Lookbook</p>
                <h2 className="font-display text-2xl sm:text-3xl font-light">{section.title}</h2>
                <p className="text-xs text-gray-400 mt-1">{section.items.length} looks</p>
              </div>
              <Link
                href={section.shop}
                prefetch
                className="text-xs uppercase tracking-widest text-gold hover:underline"
              >
                {section.title === "Fashion Shows" ? "View in Shop →" : "Shop →"}
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 lg:gap-4">
              {section.items.map((item) => (
                <Link
                  key={item.src}
                  href={section.shop}
                  prefetch
                  className="group relative aspect-[3/4] overflow-hidden block bg-luxury-gray"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.label}
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-luxury-black/20 group-hover:bg-luxury-black/40 transition-colors" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-gold text-luxury-black text-[9px] uppercase tracking-widest px-2.5 py-1 font-medium">
                      {item.style}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-luxury-black/90 to-transparent">
                    <p className="text-[10px] uppercase tracking-widest text-white font-light line-clamp-2">
                      {item.label}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
