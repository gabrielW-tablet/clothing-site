"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Package, Users, ShoppingCart, DollarSign } from "lucide-react";
import type { Order, Product } from "@/types";

interface Stats {
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  revenue: number;
  lowStock: Product[];
  recentOrders: Order[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then(setStats);
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  const cards = [
    { label: "Products", value: stats.totalProducts, icon: Package },
    { label: "Customers", value: stats.totalUsers, icon: Users },
    { label: "Orders", value: stats.totalOrders, icon: ShoppingCart },
    { label: "Revenue", value: formatPrice(stats.revenue), icon: DollarSign },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="border border-gray-100 p-6 luxury-shadow">
              <div className="flex items-center justify-between mb-3">
                <Icon size={20} className="text-gold" />
              </div>
              <p className="text-2xl font-light">{card.value}</p>
              <p className="text-xs uppercase tracking-widest text-luxury-muted mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>

      {stats.lowStock.length > 0 && (
        <div>
          <h2 className="text-sm uppercase tracking-widest font-medium mb-4">Low Stock Alert</h2>
          <div className="border border-gray-100 divide-y">
            {stats.lowStock.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-light">{product.name}</p>
                  <p className="text-xs text-luxury-muted">{product.brand}</p>
                </div>
                <Badge variant="danger">{product.stock} left</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-sm uppercase tracking-widest font-medium mb-4">Recent Orders</h2>
        {stats.recentOrders.length === 0 ? (
          <p className="text-sm text-luxury-muted">No orders yet</p>
        ) : (
          <div className="border border-gray-100 divide-y">
            {stats.recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-medium">{order.orderNumber}</p>
                  <p className="text-xs text-luxury-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge>{order.status}</Badge>
                  <span className="text-sm font-medium">{formatPrice(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
