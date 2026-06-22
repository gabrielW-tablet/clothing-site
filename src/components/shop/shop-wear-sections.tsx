"use client";

import { WEAR_SECTIONS } from "@/lib/fashion-images";

type ShopWearSectionsProps = {
  activeCategory?: string;
};

export function ShopWearSections({ activeCategory = "" }: ShopWearSectionsProps) {
  const sections =
    activeCategory && activeCategory !== ""
      ? WEAR_SECTIONS.filter((s) => s.category === activeCategory)
      : WEAR_SECTIONS;

  return (
    <div className="space-y-14 lg:space-y-16 mb-12 lg:mb-16">
      {sections.map((section) => (
        <section key={section.category} id={`shop-${section.category.toLowerCase()}`}>
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Collection</p>
            <h2 className="font-display text-xl sm:text-2xl font-light tracking-wide">{section.title}</h2>
            <p className="text-xs text-luxury-muted mt-1">{section.items.length} looks</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 lg:gap-4">
            {section.items.map((item) => (
              <div
                key={item.src}
                className="group relative aspect-[3/4] overflow-hidden bg-surface-elevated luxury-shadow"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.label}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2">
                  <span className="bg-gold text-luxury-black text-[8px] uppercase tracking-widest px-2 py-0.5 font-medium">
                    {item.style}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-luxury-black/80 to-transparent">
                  <p className="text-[9px] uppercase tracking-wider text-white line-clamp-2">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
