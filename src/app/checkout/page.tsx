"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PaymentMethodForm, type PaymentFormFields } from "@/components/checkout/payment-method-form";
import { Lock } from "lucide-react";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    shippingName: "",
    shippingEmail: "",
    shippingPhone: "",
    shippingAddress: "",
    shippingCity: "",
    shippingCountry: "",
    shippingPostal: "",
  });

  const [payment, setPayment] = useState<PaymentFormFields>({
    paymentMethod: "CARD",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cryptoCoin: "BTC",
    paymentReference: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      fetch("/api/profile")
        .then((res) => res.json())
        .then((data) => {
          if (!data.error) {
            setForm({
              shippingName: data.name || "",
              shippingEmail: data.email || "",
              shippingPhone: data.phone || "",
              shippingAddress: data.address || "",
              shippingCity: data.city || "",
              shippingCountry: data.country || "",
              shippingPostal: data.postalCode || "",
            });
          }
        });
    }
  }, [session]);

  if (status === "loading") return null;
  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  const total = subtotal();
  const shipping = total > 500 ? 0 : 25;
  const grandTotal = total + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        ...payment,
        items,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Checkout failed");
      return;
    }

    clearCart();
    router.push(`/orders/${data.id}?success=true`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12 bg-page min-h-screen">
      <div className="flex items-center gap-2 mb-8">
        <Lock size={16} className="text-gold" />
        <h1 className="font-display text-3xl font-light">Secure Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <div className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-sm uppercase tracking-widest font-medium">Shipping Information</h2>

            {error && <div className="bg-red-50 text-red-600 text-sm p-3">{error}</div>}

            <Input
              label="Full Name"
              value={form.shippingName}
              onChange={(e) => setForm({ ...form, shippingName: e.target.value })}
              required
            />
            <Input
              label="Email"
              type="email"
              value={form.shippingEmail}
              onChange={(e) => setForm({ ...form, shippingEmail: e.target.value })}
              required
            />
            <Input
              label="Phone"
              value={form.shippingPhone}
              onChange={(e) => setForm({ ...form, shippingPhone: e.target.value })}
              required
            />
            <Input
              label="Address"
              value={form.shippingAddress}
              onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="City"
                value={form.shippingCity}
                onChange={(e) => setForm({ ...form, shippingCity: e.target.value })}
                required
              />
              <Input
                label="Postal Code"
                value={form.shippingPostal}
                onChange={(e) => setForm({ ...form, shippingPostal: e.target.value })}
                required
              />
            </div>
            <Input
              label="Country"
              value={form.shippingCountry}
              onChange={(e) => setForm({ ...form, shippingCountry: e.target.value })}
              required
            />
          </div>

          <PaymentMethodForm
            values={payment}
            onChange={(patch) => setPayment((prev) => ({ ...prev, ...patch }))}
            orderTotal={grandTotal}
          />
        </div>

        <div>
          <div className="border border-page-dark/40 p-6 lg:p-8 luxury-shadow sticky top-28 bg-surface-elevated">
            <h2 className="text-sm uppercase tracking-widest font-medium mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                  <div className="relative w-16 h-20 bg-page flex-shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-light">{item.name}</p>
                    <p className="text-xs text-luxury-muted">
                      {item.size} / {item.color} x{item.quantity}
                    </p>
                    <p className="font-medium mt-1">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm border-t border-page-dark/30 pt-4">
              <div className="flex justify-between">
                <span className="text-luxury-muted">Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-luxury-muted">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-medium text-base pt-2 border-t border-page-dark/30">
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <Button type="submit" className="w-full mt-6" loading={loading}>
              Place Order — {formatPrice(grandTotal)}
            </Button>

            <p className="text-[10px] text-luxury-muted text-center mt-4">
              Payment via {payment.paymentMethod === "CARD" ? "card" : payment.paymentMethod === "CRYPTO" ? "crypto" : "bank transfer"} · Secure checkout
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
