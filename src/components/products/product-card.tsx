"use client";

import Link from "next/link";
import { Heart } from "lucide-react";import { formatPrice, parseList } from "@/lib/utils";
import type { Product } from "@/types";
import { useSession } from "next-auth/react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onWishlistToggle?: () => void;
  isWishlisted?: boolean;
}

export function ProductCard({ product, onWishlistToggle, isWishlisted }: ProductCardProps) {
  const { data: session } = useSession();
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const images = parseList(product.images);
  const mainImage = images[0];

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!session) {
      window.location.href = "/login";
      return;
    }
    setWishlistLoading(true);
    try {
      if (isWishlisted) {
        await fetch("/api/wishlist", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: product.id }),
        });
      } else {
        await fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: product.id }),
        });
      }
      onWishlistToggle?.();
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <Link href={`/shop/${product.slug}`} prefetch className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4 luxury-shadow group-hover:luxury-shadow-lg transition-shadow duration-500">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mainImage}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />        <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/5 transition-colors duration-500" />
        {product.compareAt && (
          <span className="absolute top-3 left-3 bg-gold text-white text-[9px] uppercase tracking-widest px-2.5 py-1">
            Sale
          </span>
        )}
        {product.featured && !product.compareAt && (
          <span className="absolute top-3 left-3 bg-luxury-black text-gold text-[9px] uppercase tracking-widest px-2.5 py-1 border border-gold/30">
            Featured
          </span>
        )}
        <button
          onClick={handleWishlist}
          disabled={wishlistLoading}
          className="absolute top-3 right-3 p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            size={16}
            className={isWishlisted ? "fill-gold text-gold" : "text-luxury-black"}
          />
        </button>
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
      <div className="space-y-1 px-0.5">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{product.brand}</p>
        <h3 className="text-sm font-light group-hover:text-gold transition-colors duration-300 line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-sm font-medium">{formatPrice(product.price)}</span>
          {product.compareAt && (
            <span className="text-xs text-luxury-muted line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
