/** Local collection images — served from /public/ user upload folders */

import { CHILDREN_SITE_IMAGES } from "./children-site-images";
import { MENS_SITE_IMAGES } from "./mens-site-images";
import { WEMANS_SITE_IMAGES } from "./wemans-site-images";
import { SHOW_SITE_IMAGES } from "./show-site-images";

const base = "/collections";

const KIDS_LABELS = [
  "Ankara Party Dress",
  "Senator Mini Set",
  "Kente Dashiki",
  "Lace Tulle Gown",
  "Neon Street Set",
  "Junior Agbada",
  "Candy Stripe Dress",
  "Afrobeat Graphic Tee",
  "Sunshine Romper",
  "Velvet Sunday Best",
  "Little Luxe Set",
] as const;

const WOMENS_LABELS = [
  "Evening Gown",
  "Ankara Couture Dress",
  "Swiss Lace Ensemble",
  "Silk Wrap Dress",
  "Velvet Designer Blazer",
  "Heritage Kaftan",
  "Floral Midi Dress",
  "Gold Embroidered Gown",
  "Tailored Power Suit",
  "Resort Maxi Dress",
  "Crystal Cocktail Dress",
  "Classic A-Line Dress",
  "Luxury Jumpsuit",
  "Statement Blouse Set",
  "Signature Evening Look",
] as const;

const MENS_LABELS = [
  "Imperial Senator Suit",
  "Royal Blue Senator",
  "Grand Agbada",
  "Executive Three-Piece",
  "Ankara Couture Blazer",
  "Heritage Kaftan",
  "Silk Cuban Shirt",
  "Luxury Street Set",
  "Velvet Dinner Jacket",
  "Platinum Formal Set",
  "Classic Menswear",
] as const;

const SHOW_LABELS = [
  "Runway Opening Look",
  "Couture Walk",
  "Evening Showpiece",
  "Designer Spotlight",
  "Gold Runway Moment",
  "Luxury Catwalk",
  "Signature Show Look",
  "Front Row Style",
  "Haute Couture Walk",
  "Finale Ensemble",
  "Star Model Moment",
  "Premium Runway Set",
  "Fashion Week Highlight",
  "Exclusive Show Look",
  "Closing Walk",
] as const;

const KIDS_STYLE_TAGS = ["Festive", "Formal", "Heritage", "Couture", "Streetwear", "Ceremonial", "Playful", "Urban", "Casual", "Elegant", "Luxury"] as const;
const WOMENS_STYLE_TAGS = ["Evening", "Ankara", "Lace", "Silk", "Couture", "Heritage", "Floral", "Ceremonial", "Tailored", "Resort", "Cocktail", "Classic", "Luxury", "Statement", "Signature"] as const;
const MENS_STYLE_TAGS = ["Formal", "Senator", "Ceremonial", "Tailored", "Ankara", "Heritage", "Resort", "Streetwear", "Evening", "Luxury", "Classic"] as const;
const SHOW_STYLE_TAGS = ["Runway", "Couture", "Evening", "Designer", "Luxury", "Catwalk", "Signature", "Premium", "Haute", "Finale", "Exclusive", "Star", "Fashion Week", "Spotlight", "Show"] as const;

export const CATEGORY_BANNERS = {
  CHILDREN: CHILDREN_SITE_IMAGES[0],
  TEENAGERS: `${base}/teenagers.jpg`,
  YOUTHS: WEMANS_SITE_IMAGES[0],
  ADULTS: MENS_SITE_IMAGES[0],
} as const;

export const KIDS_STYLES = CHILDREN_SITE_IMAGES.map((src, i) => ({
  src,
  label: KIDS_LABELS[i] ?? `Kids Style ${i + 1}`,
  style: KIDS_STYLE_TAGS[i] ?? "Kids",
})) as readonly { src: string; label: string; style: string }[];

export const ADULT_STYLES = MENS_SITE_IMAGES.map((src, i) => ({
  src,
  label: MENS_LABELS[i] ?? `Men's Style ${i + 1}`,
  style: MENS_STYLE_TAGS[i] ?? "Mens",
})) as readonly { src: string; label: string; style: string }[];

export const YOUTH_STYLES = WEMANS_SITE_IMAGES.map((src, i) => ({
  src,
  label: WOMENS_LABELS[i] ?? `Women's Style ${i + 1}`,
  style: WOMENS_STYLE_TAGS[i] ?? "Womens",
})) as readonly { src: string; label: string; style: string }[];

export const SHOW_STYLES = SHOW_SITE_IMAGES.map((src, i) => ({
  src,
  label: SHOW_LABELS[i] ?? `Show Look ${i + 1}`,
  style: SHOW_STYLE_TAGS[i] ?? "Runway",
})) as readonly { src: string; label: string; style: string }[];

export const HERO_SLIDES = [
  ...KIDS_STYLES,
  ...ADULT_STYLES,
  ...YOUTH_STYLES,
  ...SHOW_STYLES,
] as readonly { src: string; label: string; style: string }[];

export const WEAR_SECTIONS = [
  { title: "Men's Wear", category: "ADULTS", shop: "/shop?category=ADULTS", items: ADULT_STYLES },
  { title: "Children's Wear", category: "CHILDREN", shop: "/shop?category=CHILDREN", items: KIDS_STYLES },
  { title: "Women's Wear", category: "YOUTHS", shop: "/shop?category=YOUTHS", items: YOUTH_STYLES },
  { title: "Fashion Shows", category: "SHOWS", shop: "/shop?category=SHOWS", items: SHOW_STYLES },
] as const;

export const HOME_PREVIEW_LIMIT = 5;

/** Homepage — 5 previews per collection; full sets in Shop & Gallery */
export const HOME_WEAR_SECTIONS = WEAR_SECTIONS.map((section) => ({
  ...section,
  items: section.items.slice(0, HOME_PREVIEW_LIMIT),
}));

/** Homepage hero — one highlight from each line plus a fifth look */
export const HOME_HERO_SLIDES = [
  ADULT_STYLES[0],
  KIDS_STYLES[0],
  YOUTH_STYLES[0],
  SHOW_STYLES[0],
  ADULT_STYLES[1] ?? YOUTH_STYLES[1],
].filter(Boolean) as readonly { src: string; label: string; style: string }[];

export const CHILDREN_IMAGES = CHILDREN_SITE_IMAGES;
export const TEEN_IMAGES = Array.from({ length: 10 }, (_, i) =>
  `${base}/products/teenagers-${String(i + 1).padStart(2, "0")}.jpg`
) as readonly string[];
export const YOUTH_IMAGES = WEMANS_SITE_IMAGES;
export const ADULT_IMAGES = MENS_SITE_IMAGES;
