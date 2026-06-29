import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { getAuthOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validations";
import { generateOrderNumber } from "@/lib/utils";
import type { z } from "zod";

type CheckoutData = z.infer<typeof checkoutSchema>;

function buildPaymentNote(data: CheckoutData): string | undefined {
  if (data.paymentMethod === "CARD") {
    const last4 = (data.cardNumber || "").replace(/\D/g, "").slice(-4);
    return `Card •••• ${last4} (${data.cardName})`;
  }
  if (data.paymentMethod === "CRYPTO") {
    const ref = data.paymentReference ? ` | Tx: ${data.paymentReference}` : "";
    return `${data.cryptoCoin} payment${ref}`;
  }
  if (data.paymentReference) {
    return `Bank transfer ref: ${data.paymentReference}`;
  }
  return "Bank transfer";
}

export async function GET() {
  try {
    const session = await getServerSession(getAuthOptions());
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const where =
      session.user.role === "ADMIN" ? {} : { userId: session.user.id };

    const orders = await prisma.order.findMany({
      where,
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders);
  } catch {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(getAuthOptions());
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { items, ...checkoutFields } = body;

    const parsed = checkoutSchema.safeParse(checkoutFields);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const subtotal = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0
    );
    const shippingCost = subtotal > 500 ? 0 : 25;
    const total = subtotal + shippingCost;

    const paymentNote = buildPaymentNote(parsed.data);

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: session.user.id,
        subtotal,
        shipping: shippingCost,
        total,
        shippingName: parsed.data.shippingName,
        shippingEmail: parsed.data.shippingEmail,
        shippingPhone: parsed.data.shippingPhone,
        shippingAddress: parsed.data.shippingAddress,
        shippingCity: parsed.data.shippingCity,
        shippingCountry: parsed.data.shippingCountry,
        shippingPostal: parsed.data.shippingPostal,
        paymentMethod: parsed.data.paymentMethod,
        paymentNote,
        items: {
          create: items.map(
            (item: {
              productId: string;
              name: string;
              brand: string;
              price: number;
              size: string;
              color: string;
              quantity: number;
              image: string;
            }) => ({
              productId: item.productId,
              name: item.name,
              brand: item.brand,
              price: item.price,
              size: item.size,
              color: item.color,
              quantity: item.quantity,
              image: item.image,
            })
          ),
        },
      },
      include: { items: true },
    });

    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    try {
      const { sendOrderNotificationEmail, isEmailConfigured } = await import("@/lib/email");
      if (isEmailConfigured()) {
        await sendOrderNotificationEmail({
          orderNumber: order.orderNumber,
          customerName: parsed.data.shippingName,
          customerEmail: parsed.data.shippingEmail,
          customerPhone: parsed.data.shippingPhone,
          total: order.total,
          paymentMethod: parsed.data.paymentMethod,
          paymentNote,
          items: order.items.map((item) => ({
            name: item.name,
            brand: item.brand,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
            price: item.price,
          })),
          shippingAddress: parsed.data.shippingAddress,
          shippingCity: parsed.data.shippingCity,
          shippingCountry: parsed.data.shippingCountry,
          shippingPostal: parsed.data.shippingPostal,
        });
      }
    } catch (emailError) {
      console.error("Order email notification failed:", emailError);
    }

    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
