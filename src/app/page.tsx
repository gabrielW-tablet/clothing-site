import { HeroSection } from "@/components/home/hero-section";
import { BrandShowcase } from "@/components/home/brand-showcase";
import { FashionStylesShowcase } from "@/components/home/fashion-styles-showcase";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandShowcase />
      <FashionStylesShowcase />

      <section className="py-16 lg:py-20 bg-luxury-black text-white relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">{SITE_NAME}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-light mb-6">Dress Like a Star</h2>
          <p className="max-w-lg mx-auto text-gray-400 mb-8 font-light leading-relaxed">
            Premium luxury fashion for every generation. Browse children&apos;s, men&apos;s, and women&apos;s wear in our shop and gallery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" prefetch>
              <Button variant="secondary" size="lg">Shop Now</Button>
            </Link>
            <Link href="/gallery" prefetch>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-luxury-black">
                View Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
