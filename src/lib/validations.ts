import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const resetRequestSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
});

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
});

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  brand: z.string().min(1),
  price: z.number().positive(),
  compareAt: z.number().positive().optional().nullable(),
  category: z.enum(["CHILDREN", "TEENAGERS", "YOUTHS", "ADULTS"]),
  sizes: z.string().min(1),
  colors: z.string().min(1),
  images: z.string().min(1),
  stock: z.number().int().min(0),
  featured: z.boolean(),
});

export const checkoutSchema = z
  .object({
    shippingName: z.string().min(2),
    shippingEmail: z.string().email(),
    shippingPhone: z.string().min(5),
    shippingAddress: z.string().min(5),
    shippingCity: z.string().min(2),
    shippingCountry: z.string().min(2),
    shippingPostal: z.string().min(2),
    paymentMethod: z.enum(["CARD", "CRYPTO", "BANK_TRANSFER"]),
    cardName: z.string().optional(),
    cardNumber: z.string().optional(),
    cardExpiry: z.string().optional(),
    cardCvv: z.string().optional(),
    cryptoCoin: z.enum(["BTC", "ETH", "USDT"]).optional(),
    paymentReference: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.paymentMethod === "CARD") {
      const digits = (data.cardNumber || "").replace(/\D/g, "");
      if (digits.length < 15) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Enter a valid card number", path: ["cardNumber"] });
      }
      if (!data.cardName || data.cardName.length < 2) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Name on card is required", path: ["cardName"] });
      }
      if (!/^\d{2}\/\d{2}$/.test(data.cardExpiry || "")) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Use MM/YY format", path: ["cardExpiry"] });
      }
      if (!/^\d{3,4}$/.test(data.cardCvv || "")) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Enter a valid CVV", path: ["cardCvv"] });
      }
    }
    if (data.paymentMethod === "CRYPTO" && !data.cryptoCoin) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Select a cryptocurrency", path: ["cryptoCoin"] });
    }
  });

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  subject: z.string().optional(),
});

export const orderInquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().optional(),
  productName: z.string().min(1),
  productSlug: z.string().optional(),
  size: z.string().optional(),
  color: z.string().optional(),
  quantity: z.number().int().min(1).optional(),
  price: z.number().optional(),
});
