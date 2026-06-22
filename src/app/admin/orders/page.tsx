"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import type { Order } from "@/types";

const statuses = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId: string, status: string) => {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchOrders();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-light mb-6">Orders ({orders.length})</h2>

      {orders.length === 0 ? (
        <p className="text-sm text-luxury-muted">No orders yet</p>
      ) : (
        <div className="border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">Order</th>
                <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden sm:table-cell">Customer</th>
                <th className="text-left p-4 text-xs uppercase tracking-wider font-medium hidden md:table-cell">Date</th>
                <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">Total</th>
                <th className="text-left p-4 text-xs uppercase tracking-wider font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-xs text-luxury-muted">{order.items.length} items</p>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <p>{order.shippingName}</p>
                    <p className="text-xs text-luxury-muted">{order.shippingEmail}</p>
                  </td>
                  <td className="p-4 hidden md:table-cell text-luxury-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 font-medium">{formatPrice(order.total)}</td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className="text-xs border border-gray-200 px-2 py-1 focus:border-gold focus:outline-none"
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
