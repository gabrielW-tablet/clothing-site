"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";

function CartSignIn() {
  return (
    <div className="mt-6 pt-6 border-t border-page-dark/30 space-y-4">
      <p className="text-xs uppercase tracking-widest text-luxury-muted text-center">
        Sign in to checkout
      </p>
      <GoogleSignInButton callbackUrl="/checkout" />
      <Link href="/login?callbackUrl=/checkout" className="block text-center text-xs uppercase tracking-wider text-gold hover:underline">
        Sign in with email
      </Link>
    </div>
  );
}

export default function CartPage() {
  const { data: session } = useSession();
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCartStore();
  const total = subtotal();
  const shipping = total > 500 ? 0 : total > 0 ? 25 : 0;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <ShoppingBag size={48} className="mx-auto mb-6 text-gray-300" />
        <h1 className="font-display text-3xl font-light mb-4">Your Cart is Empty</h1>
        <p className="text-luxury-muted mb-8">Discover our luxury collections</p>
        <Link href="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-light mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.size}-${item.color}`}
              className="flex gap-4 sm:gap-6 border-b border-gray-100 pb-6"
            >
              <div className="relative w-24 h-32 sm:w-32 sm:h-40 flex-shrink-0 bg-gray-50 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gold">{item.brand}</p>
                  <h3 className="text-sm sm:text-base font-light mt-1">{item.name}</h3>
                  <p className="text-xs text-luxury-muted mt-1">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <p className="text-sm font-medium mt-2">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                      className="p-1 border border-gray-200 hover:border-gold"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                      className="p-1 border border-gray-200 hover:border-gold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.size, item.color)}
                    className="text-luxury-muted hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-xs uppercase tracking-wider text-luxury-muted hover:text-red-500 transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="lg:col-span-1">
          <div className="border border-gray-100 p-6 lg:p-8 luxury-shadow sticky top-28">
            <h2 className="text-sm uppercase tracking-widest font-medium mb-6">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-luxury-muted">Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-luxury-muted">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              {total < 500 && total > 0 && (
                <p className="text-xs text-gold">Free shipping on orders over $500</p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between font-medium text-base">
                <span>Total</span>
                <span>{formatPrice(total + shipping)}</span>
              </div>
            </div>

            {session ? (
              <Link href="/checkout" className="block mt-6">
                <Button className="w-full">Proceed to Checkout</Button>
              </Link>
            ) : (
              <Suspense fallback={null}>
                <CartSignIn />
              </Suspense>
            )}

            <Link href="/shop" className="block mt-4 text-center text-xs uppercase tracking-wider text-luxury-muted hover:text-gold">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
