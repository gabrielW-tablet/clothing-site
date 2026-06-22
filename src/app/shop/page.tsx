"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ProductCard } from "@/components/products/product-card";
import { ShopWearSections } from "@/components/shop/shop-wear-sections";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProductGridSkeleton, ShopPageSkeleton } from "@/components/ui/page-skeletons";
import { AGE_CATEGORIES, SHOP_CATEGORIES, BRANDS } from "@/lib/utils";
import type { Product } from "@/types";
import { SlidersHorizontal, X } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    brand: searchParams.get("brand") || "",
    size: "",
    color: "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
    featured: searchParams.get("featured") || "",
  });

  const isShowsView = filters.category === "SHOWS";
  const [productsLoading, setProductsLoading] = useState(
    () => searchParams.get("category") !== "SHOWS"
  );

  type Filters = typeof filters;

  const fetchProducts = async (p = 1, activeFilters?: Filters) => {
    const f = activeFilters ?? filters;
    if (f.category === "SHOWS") {
      setProducts([]);
      setTotal(0);
      setPage(1);
      setProductsLoading(false);
      return;
    }

    setProductsLoading(true);
    const params = new URLSearchParams();
    if (f.search) params.set("search", f.search);
    if (f.category) params.set("category", f.category);
    if (f.brand) params.set("brand", f.brand);
    if (f.size) params.set("size", f.size);
    if (f.color) params.set("color", f.color);
    if (f.minPrice) params.set("minPrice", f.minPrice);
    if (f.maxPrice) params.set("maxPrice", f.maxPrice);
    if (f.sort) params.set("sort", f.sort);
    if (f.featured) params.set("featured", f.featured);
    params.set("page", String(p));
    params.set("limit", "12");

    const res = await fetch(`/api/products?${params}`);
    const data = await res.json();
    setProducts(data.products || []);
    setTotal(data.pagination?.total || 0);
    setPage(p);
    setProductsLoading(false);
  };

  const fetchWishlist = async () => {
    try {
      const res = await fetch("/api/wishlist");
      if (res.ok) {
        const data = await res.json();
        setWishlistIds(new Set(data.map((w: { productId: string }) => w.productId)));
      }
    } catch {
      /* not logged in */
    }
  };

  useEffect(() => {
    fetchProducts();
    const id = window.setTimeout(() => fetchWishlist(), 1200);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setCategory = (category: string) => {
    const next = { ...filters, category };
    setFilters(next);
    router.push(category ? `/shop?category=${category}` : "/shop");
    fetchProducts(1, next);

    if (category) {
      setTimeout(() => {
        document.getElementById(`shop-${category.toLowerCase()}`)?.scrollIntoView({ behavior: "instant", block: "start" });
      }, 100);
    }
  };

  const handleFilter = () => {
    fetchProducts(1);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      brand: "",
      size: "",
      color: "",
      minPrice: "",
      maxPrice: "",
      sort: "newest",
      featured: "",
    });
  };

  const totalPages = Math.ceil(total / 12);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12 bg-page min-h-screen">
      <div className="mb-8 lg:mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-light tracking-wide mb-2">Shop</h1>
        <p className="text-sm text-luxury-muted mb-6">
          {isShowsView
            ? "Fashion show collection"
            : `${total} product${total === 1 ? "" : "s"} found`}
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setCategory("")}
            className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
              !filters.category ? "bg-luxury-black text-white border-luxury-black" : "border-page-dark/50 hover:border-gold"
            }`}
          >
            All
          </button>
          {SHOP_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                filters.category === cat.value ? "bg-luxury-black text-white border-luxury-black" : "border-page-dark/50 hover:border-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <ShopWearSections activeCategory={filters.category} />

      {!isShowsView && (
        <div className="flex flex-col lg:flex-row gap-8 border-t border-page-dark/40 pt-10">
          <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? "block" : "hidden lg:block"}`}>
            <div className="sticky top-28 space-y-6">
              <div className="flex items-center justify-between lg:hidden mb-4">
                <h2 className="text-sm uppercase tracking-widest font-medium">Filters</h2>
                <button onClick={() => setShowFilters(false)}><X size={20} /></button>
              </div>

              <Input
                label="Search"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="Search products..."
              />

              <Select
                label="Category"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                options={[
                  { value: "", label: "All Categories" },
                  ...AGE_CATEGORIES.map((c) => ({ value: c.value, label: c.label })),
                ]}
              />

              <Select
                label="Brand"
                value={filters.brand}
                onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
                options={[
                  { value: "", label: "All Brands" },
                  ...BRANDS.map((b) => ({ value: b, label: b })),
                ]}
              />

              <Input
                label="Size"
                value={filters.size}
                onChange={(e) => setFilters({ ...filters, size: e.target.value })}
                placeholder="e.g. M, L, 42"
              />

              <Input
                label="Color"
                value={filters.color}
                onChange={(e) => setFilters({ ...filters, color: e.target.value })}
                placeholder="e.g. Black, White"
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Min Price"
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  placeholder="0"
                />
                <Input
                  label="Max Price"
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  placeholder="10000"
                />
              </div>

              <Select
                label="Sort By"
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                options={[
                  { value: "newest", label: "Newest" },
                  { value: "price-asc", label: "Price: Low to High" },
                  { value: "price-desc", label: "Price: High to Low" },
                  { value: "name", label: "Name A-Z" },
                ]}
              />

              <div className="flex gap-3">
                <Button onClick={handleFilter} className="flex-1">Apply</Button>
                <Button variant="outline" onClick={clearFilters}>Clear</Button>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <h2 className="font-display text-xl sm:text-2xl font-light mb-6">Products</h2>

            <div className="flex items-center justify-between mb-6 lg:hidden">
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 text-sm uppercase tracking-wider"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
              <Select
                value={filters.sort}
                onChange={(e) => {
                  setFilters({ ...filters, sort: e.target.value });
                  setTimeout(() => fetchProducts(1), 0);
                }}
                options={[
                  { value: "newest", label: "Newest" },
                  { value: "price-asc", label: "Price: Low to High" },
                  { value: "price-desc", label: "Price: High to Low" },
                  { value: "name", label: "Name A-Z" },
                ]}
              />
            </div>

            {productsLoading ? (
              <ProductGridSkeleton />
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-luxury-muted">No products found matching your criteria.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.has(product.id)}
                      onWishlistToggle={fetchWishlist}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-12">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => fetchProducts(p)}
                        className={`w-10 h-10 text-sm ${
                          p === page
                            ? "bg-luxury-black text-white"
                            : "border border-gray-200 hover:border-gold"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopPageSkeleton />}>
      <ShopContent />
    </Suspense>
  );
}
