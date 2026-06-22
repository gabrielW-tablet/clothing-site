import type { Metadata } from "next";
import Image from "next/image";
import { CategoryGrid } from "@/components/home/category-grid";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CATEGORY_BANNERS } from "@/lib/fashion-images";

export const metadata: Metadata = {
  title: "Collections",
  description: "Shop luxury fashion collections for Children, Teenagers, Youths, and Adults.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-page min-h-screen">
      <div className="relative bg-luxury-black border-b border-page-dark/40 py-12 lg:py-16 overflow-hidden min-h-[220px] flex items-center">
        <Image
          src={CATEGORY_BANNERS.ADULTS}
          alt="Calisstus collections"
          fill
          className="object-cover opacity-40"
          sizes="100vw"
          priority
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center w-full text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Shop by Age</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light mb-4">Collections</h1>
          <p className="max-w-xl mx-auto text-sm text-gray-300">
            Four distinct collections — 10 unique styles in each. Colorful children&apos;s wear,
            bold teen fashion, energetic youth styles, and elegant adult luxury.
          </p>
          <Link href="/shop" className="inline-block mt-6">
            <Button variant="secondary">View All Products</Button>
          </Link>
        </div>
      </div>
      <CategoryGrid />
    </div>
  );
}
