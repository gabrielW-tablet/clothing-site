"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { PageLoading } from "@/components/ui/loading";
import { Heart } from "lucide-react";
import type { Product } from "@/types";

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [items, setItems] = useState<{ product: Product }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/wishlist");
    }
  }, [status, router]);

  const fetchWishlist = () => {
    fetch("/api/wishlist")
      .then((res) => res.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (session) fetchWishlist();
  }, [session]);

  if (status === "loading" || loading) return <PageLoading />;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="font-display text-3xl font-light mb-8">My Wishlist</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={48} className="mx-auto mb-6 text-gray-300" />
          <p className="text-luxury-muted mb-4">Your wishlist is empty</p>
          <Link href="/shop" className="text-gold text-sm uppercase tracking-wider hover:underline">
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {items.map((item) => (
            <ProductCard
              key={item.product.id}
              product={item.product}
              isWishlisted
              onWishlistToggle={fetchWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
