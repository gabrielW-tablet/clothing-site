import type { Metadata } from "next";
import { FashionGallery } from "@/components/home/fashion-gallery";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Children's, men's, and women's fashion lookbook from ${SITE_NAME}.`,
};

export default function GalleryPage() {
  return (
    <div className="bg-page min-h-screen">
      <div className="bg-surface border-b border-page-dark/40 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Lookbook</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Gallery</h1>
          <p className="max-w-xl mx-auto text-sm text-luxury-muted">
            Children&apos;s, men&apos;s, women&apos;s wear, and fashion shows — step by step from your collections.
          </p>
        </div>
      </div>
      <FashionGallery />
    </div>
  );
}
