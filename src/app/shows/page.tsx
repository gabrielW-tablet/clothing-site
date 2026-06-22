import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SHOW_STYLES } from "@/lib/fashion-images";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Fashion Shows",
  description: `Runway and fashion show highlights from ${SITE_NAME}.`,
};

export default function ShowsPage() {
  return (
    <div className="bg-page min-h-screen">
      <div className="bg-surface border-b border-page-dark/40 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Runway</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Fashion Shows</h1>
          <p className="max-w-xl mx-auto text-sm text-luxury-muted">
            Exclusive runway moments and luxury catwalk looks from your show collection.
          </p>
          <Link href="/gallery" prefetch className="inline-block mt-6 text-xs uppercase tracking-widest text-gold hover:underline">
            View Full Gallery →
          </Link>
        </div>
      </div>

      <section className="py-16 lg:py-24 bg-luxury-black text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4">
            {SHOW_STYLES.map((item) => (
              <div key={item.src} className="group relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 20vw"
                  loading="lazy"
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
