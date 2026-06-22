"use client";

import { useEffect, useState, use } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { PageLoading } from "@/components/ui/loading";
import type { Order } from "@/types";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Suspense } from "react";

const statusVariant: Record<string, "default" | "gold" | "success" | "warning" | "danger"> = {
  PENDING: "warning",
  CONFIRMED: "gold",
  PROCESSING: "gold",
  SHIPPED: "default",
  DELIVERED: "success",
  CANCELLED: "danger",
};

function OrderDetail({ id }: { id: string }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const success = searchParams.get("success");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch(`/api/orders/${id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.error) {
            router.push("/orders");
            return;
          }
          setOrder(data);
          setLoading(false);
        });
    }
  }, [session, id, router]);

  if (status === "loading" || loading) return <PageLoading />;
  if (!order) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <Link href="/orders" className="inline-flex items-center gap-2 text-sm text-luxury-muted hover:text-gold mb-8">
        <ArrowLeft size={16} /> Back to Orders
      </Link>

      {success && (
        <div className="bg-green-50 border border-green-200 p-6 mb-8 flex items-center gap-4">
          <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
          <div>
            <p className="font-medium text-green-800">Order Placed Successfully!</p>
            <p className="text-sm text-green-600">Thank you for shopping with Calisstus Luxury Fashion.</p>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-light">{order.orderNumber}</h1>
          <p className="text-sm text-luxury-muted mt-1">
            Placed on {new Date(order.createdAt).toLocaleDateString("en-US", {
              year: "numeric", month: "long", day: "numeric",
            })}
          </p>
        </div>
        <Badge variant={statusVariant[order.status] || "default"} className="text-sm px-4 py-1">
          {order.status}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm uppercase tracking-widest font-medium">Items</h2>
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-gray-100 pb-4">
              <div className="relative w-20 h-24 bg-gray-50 flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-widest text-gold">{item.brand}</p>
                <p className="text-sm font-light">{item.name}</p>
                <p className="text-xs text-luxury-muted mt-1">
                  {item.size} / {item.color} x{item.quantity}
                </p>
                <p className="text-sm font-medium mt-1">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="border border-gray-100 p-6">
            <h2 className="text-sm uppercase tracking-widest font-medium mb-4">Shipping</h2>
            <div className="text-sm space-y-1 text-luxury-muted">
              <p className="text-luxury-black font-medium">{order.shippingName}</p>
              <p>{order.shippingAddress}</p>
              <p>{order.shippingCity}, {order.shippingPostal}</p>
              <p>{order.shippingCountry}</p>
              <p className="pt-2">{order.shippingEmail}</p>
              <p>{order.shippingPhone}</p>
            </div>
          </div>

          <div className="border border-gray-100 p-6">
            <h2 className="text-sm uppercase tracking-widest font-medium mb-4">Payment</h2>
            <div className="text-sm space-y-1 text-luxury-muted">
              <p className="text-luxury-black font-medium">
                {order.paymentMethod === "CRYPTO"
                  ? "Cryptocurrency"
                  : order.paymentMethod === "BANK_TRANSFER"
                    ? "Bank Transfer"
                    : "Credit / Debit Card"}
              </p>
              {order.paymentNote && <p className="text-xs">{order.paymentNote}</p>}
              <p className="text-xs pt-2 text-gold">Awaiting payment confirmation</p>
            </div>
          </div>

          <div className="border border-gray-100 p-6">
            <h2 className="text-sm uppercase tracking-widest font-medium mb-4">Summary</h2>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-luxury-muted">Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-luxury-muted">Shipping</span>
                <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
              </div>
              <div className="flex justify-between font-medium pt-2 border-t">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <Suspense fallback={<PageLoading />}>
      <OrderDetail id={id} />
    </Suspense>
  );
}
