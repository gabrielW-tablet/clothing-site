"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { HOME_HERO_SLIDES } from "@/lib/fashion-images";
export function HeroSection() {
  const [index, setIndex] = useState(0);
  const slides = HOME_HERO_SLIDES.length > 0 ? HOME_HERO_SLIDES : [{ src: "/collections/gallery-1.jpg", label: "Luxury Fashion", style: "Luxury" }];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[index];

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-luxury-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={current.src}
        src={current.src}
        alt={current.label}
        fetchPriority={index === 0 ? "high" : "low"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-luxury-black/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-white w-full">
        <p className="text-xs sm:text-sm uppercase tracking-[0.5em] text-gold mb-4 sm:mb-6">
          {current.style}
        </p>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-wide mb-3">
          Calisstus
        </h1>
        <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-light tracking-[0.25em] uppercase text-gradient-gold mb-6 sm:mb-8">
          Luxury Fashion
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-300 leading-relaxed mb-3 font-light">
          {current.label}
        </p>
        <p className="max-w-xl mx-auto text-xs text-gray-400 mb-8 sm:mb-10">
          Premium senator suits, agbada, ankara, and luxury streetwear — children&apos;s, men&apos;s &amp; women&apos;s.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop" prefetch>
            <Button variant="secondary" size="lg">
              Shop Collection
            </Button>
          </Link>
          <Link href="/gallery" prefetch>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-luxury-black"
            >
              View Gallery
            </Button>
          </Link>
        </div>

        {slides.length > 1 && (
          <div className="flex justify-center gap-1.5 mt-10 flex-wrap max-w-lg mx-auto px-4">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-gold" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Show slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
