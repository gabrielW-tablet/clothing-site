import type { Metadata } from "next";
import { FeaturedCarousel } from "@/components/home/featured-carousel";

export const metadata: Metadata = {
  title: "Featured",
  description: "Curated featured luxury fashion with auto-sliding product showcase.",
};

export default function FeaturedPage() {
  return (
    <div className="bg-page min-h-screen">
      <div className="bg-surface border-b border-page-dark/40 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Curated Selection</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Featured</h1>
          <p className="max-w-xl mx-auto text-sm text-luxury-muted">
            Hand-picked luxury pieces with an auto-sliding showcase. Senator suits, agbada,
            ankara, and designer street-luxe.
          </p>
        </div>
      </div>
      <FeaturedCarousel />
    </div>
  );
}
