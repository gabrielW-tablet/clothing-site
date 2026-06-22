import { NextResponse } from "next/server";
import { orderInquirySchema } from "@/lib/validations";
import { sendOrderInquiryEmail, isEmailConfigured } from "@/lib/email";

export async function POST(req: Request) {
  try {
    if (!isEmailConfigured()) {
      return NextResponse.json({ error: "Contact email is not set up." }, { status: 503 });
    }

    const body = await req.json();
    const parsed = orderInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    await sendOrderInquiryEmail(parsed.data);

    return NextResponse.json({ success: true, message: "Order inquiry sent successfully." });
  } catch (error) {
    console.error("Order inquiry email error:", error);
    return NextResponse.json(
      { error: "Failed to send order inquiry. Please try again." },
      { status: 500 }
    );
  }
}
