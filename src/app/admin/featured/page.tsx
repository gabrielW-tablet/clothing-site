"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import type { Product } from "@/types";

export default function AdminFeaturedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = () => {
    fetch("/api/products?limit=100")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchProducts(); }, []);

  const toggleFeatured = async (product: Product) => {
    await fetch(`/api/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...product,
        featured: !product.featured,
      }),
    });
    fetchProducts();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  const featured = products.filter((p) => p.featured);
  const notFeatured = products.filter((p) => !p.featured);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-light mb-2">Featured Items ({featured.length})</h2>
        <p className="text-sm text-luxury-muted mb-6">
          Featured products appear on the homepage carousel
        </p>

        {featured.length === 0 ? (
          <p className="text-sm text-luxury-muted">No featured products. Toggle products below.</p>
        ) : (
          <div className="border border-gray-100 divide-y">
            {featured.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-light">{product.name}</p>
                  <p className="text-xs text-luxury-muted">{product.brand} — {formatPrice(product.price)}</p>
                </div>
                <button
                  onClick={() => toggleFeatured(product)}
                  className="text-gold hover:text-gold-dark"
                >
                  <Star size={20} className="fill-gold" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-lg font-light mb-4">All Products</h2>
        <div className="border border-gray-100 divide-y max-h-96 overflow-y-auto">
          {notFeatured.map((product) => (
            <div key={product.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div>
                <p className="text-sm font-light">{product.name}</p>
                <p className="text-xs text-luxury-muted">{product.brand} — {formatPrice(product.price)}</p>
              </div>
              <button
                onClick={() => toggleFeatured(product)}
                className="text-gray-300 hover:text-gold"
              >
                <Star size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
