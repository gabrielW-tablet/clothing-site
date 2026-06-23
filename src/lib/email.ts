import nodemailer from "nodemailer";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/utils";

function gmailUser() {
  return process.env.GMAIL_USER || CONTACT_EMAIL;
}

function hasGmailSmtpConfig() {
  return Boolean(gmailUser() && process.env.GMAIL_APP_PASSWORD);
}

function hasWeb3FormsConfig() {
  return Boolean(process.env.WEB3FORMS_ACCESS_KEY);
}

export function isEmailConfigured() {
  return Boolean(CONTACT_EMAIL && (hasGmailSmtpConfig() || hasWeb3FormsConfig()));
}

function getTransporter() {
  const user = gmailUser();
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    throw new Error("Gmail SMTP credentials missing");
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

async function sendWeb3Forms(fields: Record<string, string>, subject: string) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: process.env.WEB3FORMS_ACCESS_KEY,
      subject: `[${SITE_NAME}] ${subject}`,
      from_name: SITE_NAME,
      ...fields,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success !== true) {
    throw new Error(data.message || "Web3Forms delivery failed");
  }
}

async function sendFormSubmit(fields: Record<string, string>, subject: string) {
  const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...fields,
      _subject: `[${SITE_NAME}] ${subject}`,
      _template: "table",
      _captcha: "false",
    }),
  });

  const text = await res.text();
  let data: { success?: boolean } = {};
  try {
    data = JSON.parse(text);
  } catch {
    /* FormSubmit may return plain text on success */
  }

  if (!res.ok) {
    throw new Error(text || "FormSubmit delivery failed");
  }
  if (data.success === false) {
    throw new Error("FormSubmit rejected the message");
  }
}

async function deliverEmail(options: {
  subject: string;
  fields: Record<string, string>;
  html?: string;
  text?: string;
  replyTo?: string;
  customerEmail?: string;
  customerAutoresponse?: string;
}) {
  if (hasGmailSmtpConfig()) {
    const transporter = getTransporter();
    const from = gmailUser()!;

    await transporter.sendMail({
      from: `"${SITE_NAME}" <${from}>`,
      to: CONTACT_EMAIL,
      replyTo: options.replyTo,
      subject: `[${SITE_NAME}] ${options.subject}`,
      text: options.text ?? Object.entries(options.fields).map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: options.html,
    });

    if (options.customerEmail && options.customerAutoresponse) {
      await transporter.sendMail({
        from: `"${SITE_NAME}" <${from}>`,
        to: options.customerEmail,
        replyTo: CONTACT_EMAIL,
        subject: `[${SITE_NAME}] We received your message`,
        text: options.customerAutoresponse,
      });
    }
    return;
  }

  const payload = {
    ...options.fields,
    ...(options.replyTo ? { replyto: options.replyTo, email: options.replyTo } : {}),
  };

  if (hasWeb3FormsConfig()) {
    await sendWeb3Forms(payload, options.subject);
    return;
  }

  await sendFormSubmit(
    {
      ...payload,
      ...(options.replyTo ? { _replyto: options.replyTo } : {}),
      ...(options.customerEmail && options.customerAutoresponse
        ? { _autoresponse: options.customerAutoresponse }
        : {}),
    },
    options.subject
  );
}

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  subject?: string;
};

type OrderInquiryPayload = {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  productName: string;
  productSlug?: string;
  size?: string;
  color?: string;
  quantity?: number;
  price?: number;
};

type OrderNotificationPayload = {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  total: number;
  paymentMethod?: string;
  paymentNote?: string;
  items: Array<{
    name: string;
    brand: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }>;
  shippingAddress: string;
  shippingCity: string;
  shippingCountry: string;
  shippingPostal: string;
};

export async function sendContactEmail(payload: ContactPayload) {
  const subject = payload.subject ?? `New message from ${payload.name}`;

  await deliverEmail({
    subject,
    replyTo: payload.email,
    customerEmail: payload.email,
    customerAutoresponse: `Hi ${payload.name},\n\nThank you for contacting ${SITE_NAME}. We received your message and will reply within 24–48 hours.\n\n— ${SITE_NAME}`,
    fields: {
      name: payload.name,
      customer_email: payload.email,
      message: payload.message,
    },
    text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
    html: `
      <h2>New contact message</h2>
      <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <hr />
      <p>${escapeHtml(payload.message).replace(/\n/g, "<br />")}</p>
    `,
  });
}

export async function sendOrderInquiryEmail(payload: OrderInquiryPayload) {
  const fields: Record<string, string> = {
    name: payload.name,
    customer_email: payload.email,
    product: payload.productName,
    message: payload.message || "(No additional message)",
  };
  if (payload.phone) fields.phone = payload.phone;
  if (payload.size) fields.size = payload.size;
  if (payload.color) fields.color = payload.color;
  if (payload.quantity) fields.quantity = String(payload.quantity);
  if (payload.price != null) fields.price = `$${payload.price}`;
  if (payload.productSlug) fields.product_link = `/shop/${payload.productSlug}`;

  await deliverEmail({
    subject: `Order inquiry: ${payload.productName}`,
    replyTo: payload.email,
    customerEmail: payload.email,
    customerAutoresponse: `Hi ${payload.name},\n\nWe received your order inquiry for "${payload.productName}". Our team will contact you shortly.\n\n— ${SITE_NAME}`,
    fields,
  });
}

export async function sendWelcomeEmail(payload: { name: string; email: string }) {
  await deliverEmail({
    subject: "Welcome to Calisstus",
    replyTo: CONTACT_EMAIL,
    customerEmail: payload.email,
    customerAutoresponse: `Hi ${payload.name},\n\nWelcome to ${SITE_NAME}! Your account is ready. Browse our collections and enjoy luxury fashion.\n\n— ${SITE_NAME}`,
    fields: {
      name: payload.name,
      customer_email: payload.email,
      event: "new_account_welcome",
    },
    text: `Welcome ${payload.name}! Your ${SITE_NAME} account was created successfully.`,
    html: `
      <h2>Welcome to ${escapeHtml(SITE_NAME)}</h2>
      <p>Hi ${escapeHtml(payload.name)},</p>
      <p>Your account has been created successfully. You can now shop, save wishlists, and track orders.</p>
      <p>— ${escapeHtml(SITE_NAME)}</p>
    `,
  });
}

export async function sendNewAccountAdminEmail(payload: { name: string; email: string }) {
  await deliverEmail({
    subject: `New account: ${payload.name}`,
    replyTo: payload.email,
    fields: {
      name: payload.name,
      customer_email: payload.email,
      event: "new_account_admin_alert",
    },
    text: `New user registered:\nName: ${payload.name}\nEmail: ${payload.email}`,
    html: `
      <h2>New account registered</h2>
      <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    `,
  });
}

/** Sends welcome + admin emails without failing signup if delivery is unavailable. */
export async function notifyNewAccount(payload: { name: string; email: string }) {
  if (!isEmailConfigured()) return;

  try {
    await sendWelcomeEmail(payload);
  } catch (error) {
    console.error("Welcome email error:", error);
  }

  try {
    await sendNewAccountAdminEmail(payload);
  } catch (error) {
    console.error("Admin new-account email error:", error);
  }
}

export async function sendOrderNotificationEmail(payload: OrderNotificationPayload) {
  const itemsSummary = payload.items
    .map(
      (item) =>
        `${item.name} (${item.brand}) x${item.quantity} — ${item.size}, ${item.color} — $${item.price * item.quantity}`
    )
    .join("\n");

  await deliverEmail({
    subject: `New order #${payload.orderNumber}`,
    replyTo: payload.customerEmail,
    customerEmail: payload.customerEmail,
    customerAutoresponse: `Hi ${payload.customerName},\n\nThank you for your order #${payload.orderNumber}. Total: $${payload.total}. Payment: ${payload.paymentMethod || "CARD"}. We will process it shortly.\n\n— ${SITE_NAME}`,
    fields: {
      order_number: payload.orderNumber,
      customer_name: payload.customerName,
      customer_email: payload.customerEmail,
      customer_phone: payload.customerPhone,
      total: `$${payload.total}`,
      payment_method: payload.paymentMethod || "CARD",
      payment_note: payload.paymentNote || "",
      items: itemsSummary,
      shipping_address: `${payload.shippingAddress}, ${payload.shippingCity}, ${payload.shippingCountry} ${payload.shippingPostal}`,
    },
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
