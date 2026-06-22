"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { formatPrice, parseList } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { PageLoading } from "@/components/ui/loading";
import { useCartStore } from "@/store/cart-store";
import { useSession } from "next-auth/react";
import { Heart, ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/types";
import { OrderInquiryForm } from "@/components/contact/order-inquiry-form";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const addItem = useCartStore((s) => s.addItem);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const res = await fetch(`/api/products/${slug}`);
        const data = await res.json();
        if (data.error) {
          router.push("/shop");
          return;
        }
        setProduct(data);
        const sizes = parseList(data.sizes);
        const colors = parseList(data.colors);
        if (sizes.length) setSelectedSize(sizes[0]);
        if (colors.length) setSelectedColor(colors[0]);

        if (session) {
          const wishRes = await fetch("/api/wishlist");
          if (wishRes.ok) {
            const wishlist = await wishRes.json();
            if (Array.isArray(wishlist)) {
              setIsWishlisted(wishlist.some((w: { productId: string }) => w.productId === data.id));
            }
          }
        }
      } catch {
        router.push("/shop");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [slug, router, session]);

  if (loading || !product) return <PageLoading />;

  const images = parseList(product.images);
  const sizes = parseList(product.sizes);
  const colors = parseList(product.colors);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: images[0],
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = async () => {
    if (!session) {
      router.push("/login");
      return;
    }
    if (isWishlisted) {
      await fetch("/api/wishlist", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      setIsWishlisted(false);
    } else {
      await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      setIsWishlisted(true);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-luxury-muted hover:text-gold mb-8 transition-colors">
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <div className="relative aspect-[3/4] bg-gray-50 mb-4 overflow-hidden">
            <Image
              src={images[selectedImage] || images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="50vw"
              priority
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-24 overflow-hidden border-2 ${
                    i === selectedImage ? "border-gold" : "border-transparent"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-8">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">{product.brand}</p>
          <h1 className="font-display text-3xl lg:text-4xl font-light mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
            {product.compareAt && (
              <span className="text-lg text-luxury-muted line-through">
                {formatPrice(product.compareAt)}
              </span>
            )}
          </div>

          <div className="flex gap-2 mb-6">
            <Badge variant="gold">{product.category}</Badge>
            {product.stock > 0 ? (
              <Badge variant="success">In Stock ({product.stock})</Badge>
            ) : (
              <Badge variant="danger">Out of Stock</Badge>
            )}
          </div>

          <p className="text-sm text-luxury-muted leading-relaxed mb-8">{product.description}</p>

          <div className="space-y-6 mb-8">
            {sizes.length > 0 && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-luxury-muted mb-3">Size</label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm border transition-colors ${
                        selectedSize === size
                          ? "border-luxury-black bg-luxury-black text-white"
                          : "border-gray-200 hover:border-gold"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {colors.length > 0 && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-luxury-muted mb-3">Color</label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm border transition-colors ${
                        selectedColor === color
                          ? "border-luxury-black bg-luxury-black text-white"
                          : "border-gray-200 hover:border-gold"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-widest text-luxury-muted mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-200 hover:border-gold transition-colors"
                >
                  -
                </button>
                <span className="text-lg w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 border border-gray-200 hover:border-gold transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1"
            >
              <ShoppingBag size={16} className="mr-2" />
              {added ? "Added to Cart!" : "Add to Cart"}
            </Button>
            <Button variant="outline" onClick={handleWishlist}>
              <Heart size={16} className={`mr-2 ${isWishlisted ? "fill-gold text-gold" : ""}`} />
              {isWishlisted ? "Wishlisted" : "Wishlist"}
            </Button>
          </div>

          <OrderInquiryForm
            productName={product.name}
            productSlug={product.slug}
            price={product.price}
            defaultSize={selectedSize}
            defaultColor={selectedColor}
            defaultQuantity={quantity}
          />
        </div>
      </div>
    </div>
  );
}
