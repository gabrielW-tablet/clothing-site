"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { PageLoading } from "@/components/ui/loading";
import type { Order } from "@/types";
import { Package } from "lucide-react";

const statusVariant: Record<string, "default" | "gold" | "success" | "warning" | "danger"> = {
  PENDING: "warning",
  CONFIRMED: "gold",
  PROCESSING: "gold",
  SHIPPED: "default",
  DELIVERED: "success",
  CANCELLED: "danger",
};

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/orders");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          setOrders(Array.isArray(data) ? data : []);
          setLoading(false);
        });
    }
  }, [session]);

  if (status === "loading" || loading) return <PageLoading />;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="font-display text-3xl font-light mb-8">Order History</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={48} className="mx-auto mb-6 text-gray-300" />
          <p className="text-luxury-muted mb-4">No orders yet</p>
          <Link href="/shop" className="text-gold text-sm uppercase tracking-wider hover:underline">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="block border border-gray-100 p-6 hover:border-gold transition-colors luxury-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-luxury-muted">{order.orderNumber}</p>
                  <p className="text-sm mt-1">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-luxury-muted mt-1">
                    {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={statusVariant[order.status] || "default"}>
                    {order.status}
                  </Badge>
                  <span className="font-medium">{formatPrice(order.total)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
