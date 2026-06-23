import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { sendContactEmail, isEmailConfigured } from "@/lib/email";

export async function POST(req: Request) {
  try {
    if (!isEmailConfigured()) {
      return NextResponse.json(
        {
          error:
            "Email is not configured yet. Add GMAIL_APP_PASSWORD or WEB3FORMS_ACCESS_KEY in your environment variables.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    await sendContactEmail(parsed.data);

    return NextResponse.json({ success: true, message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact email error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
