import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `CAL-${timestamp}-${random}`;
}

export function parseList(value: string): string[] {
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

export const SITE_NAME = "Calisstus Luxury Fashion";
export const SITE_SHORT = "Calisstus";

export const AGE_CATEGORIES = [
  { value: "CHILDREN", label: "Children's" },
  { value: "ADULTS", label: "Men's" },
  { value: "YOUTHS", label: "Women's" },
  { value: "TEENAGERS", label: "Teenagers" },
] as const;

export const SHOP_CATEGORIES = [
  { value: "ADULTS", label: "Men's Wear" },
  { value: "CHILDREN", label: "Children's Wear" },
  { value: "YOUTHS", label: "Women's Wear" },
  { value: "SHOWS", label: "Fashion Shows" },
] as const;

export const BRANDS = [
  "Calisstus",
  "Calisstus Luxe",
  "Calisstus Kids Luxe",
  "Calisstus Kids",
  "Starwave",
  "Starwave Teens",
  "Afro Edge",
  "Afro Play",
] as const;

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "gabrielgabriel9727@gmail.com";
