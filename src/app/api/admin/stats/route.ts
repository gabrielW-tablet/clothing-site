import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { getAuthOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(getAuthOptions());
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [totalProducts, totalUsers, totalOrders, revenue, lowStock, recentOrders] =
      await Promise.all([
        prisma.product.count(),
        prisma.user.count({ where: { role: "CUSTOMER" } }),
        prisma.order.count(),
        prisma.order.aggregate({ _sum: { total: true } }),
        prisma.product.findMany({
          where: { stock: { lte: 5 } },
          take: 5,
          orderBy: { stock: "asc" },
        }),
        prisma.order.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
          include: { items: true },
        }),
      ]);

    return NextResponse.json({
      totalProducts,
      totalUsers,
      totalOrders,
      revenue: revenue._sum.total || 0,
      lowStock,
      recentOrders,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
