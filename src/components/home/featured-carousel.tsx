"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPrice, parseList } from "@/lib/utils";
import type { Product } from "@/types";

export function FeaturedCarousel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products?featured=true&limit=12")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const visibleCount = 4;
  const maxIndex = Math.max(0, products.length - visibleCount);

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (products.length <= visibleCount) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [products.length, next]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 bg-page">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  if (products.length === 0) return null;

  const visibleProducts = products.slice(current, current + visibleCount);
  const padded =
    visibleProducts.length < visibleCount
      ? [...visibleProducts, ...products.slice(0, visibleCount - visibleProducts.length)]
      : visibleProducts;

  return (
    <section className="py-20 lg:py-28 bg-page relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Auto-Sliding Showcase</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light">Featured Collection</h2>
          </div>
          <Link
            href="/shop?featured=true"
            className="text-xs uppercase tracking-widest text-luxury-muted hover:text-gold transition-colors"
          >
            View All Featured →
          </Link>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <AnimatePresence mode="popLayout">
              {padded.map((product) => {
                const images = parseList(product.images);
                return (
                  <motion.div
                    key={`${product.id}-${current}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Link href={`/shop/${product.slug}`} className="group block">
                      <div className="relative aspect-[3/4] overflow-hidden bg-surface-elevated luxury-shadow-lg mb-4">
                        <Image
                          src={images[0]}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="25vw"
                        />
                        <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/10 transition-colors duration-500" />
                        <div className="absolute top-3 left-3">
                          <span className="bg-gold text-white text-[9px] uppercase tracking-widest px-2 py-1">
                            Featured
                          </span>
                        </div>
                      </div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{product.brand}</p>
                      <h3 className="text-sm font-light mt-1 group-hover:text-gold transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-sm font-medium mt-1">{formatPrice(product.price)}</p>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {products.length > visibleCount && (
            <>
              <button
                onClick={prev}
                className="absolute -left-3 lg:-left-5 top-[38%] p-3 bg-surface-elevated luxury-shadow hover:bg-gold hover:text-white transition-all duration-300 hidden sm:block"
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="absolute -right-3 lg:-right-5 top-[38%] p-3 bg-surface-elevated luxury-shadow hover:bg-gold hover:text-white transition-all duration-300 hidden sm:block"
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <div className="flex justify-center gap-1.5 mt-10">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === current ? "w-10 bg-gold" : "w-4 bg-gray-300 hover:bg-gold/50"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
