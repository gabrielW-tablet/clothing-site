"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORY_BANNERS } from "@/lib/fashion-images";

const categories = [
  {
    name: "Children",
    slug: "CHILDREN",
    image: CATEGORY_BANNERS.CHILDREN,
    subtitle: "Colorful & Playful",
    desc: "10 unique styles",
  },
  {
    name: "Teenagers",
    slug: "TEENAGERS",
    image: CATEGORY_BANNERS.TEENAGERS,
    subtitle: "Trendy & Bold",
    desc: "10 unique styles",
  },
  {
    name: "Youths",
    slug: "YOUTHS",
    image: CATEGORY_BANNERS.YOUTHS,
    subtitle: "Fashionable & Energetic",
    desc: "10 unique styles",
  },
  {
    name: "Adults",
    slug: "ADULTS",
    image: CATEGORY_BANNERS.ADULTS,
    subtitle: "Elegant & Luxurious",
    desc: "Senator & couture",
  },
];

export function CategoryGrid() {
  return (
    <section className="py-20 lg:py-28 bg-page">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Shop by Age</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light">
            Luxury Fashion for Every Generation
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group block relative aspect-[3/4] overflow-hidden luxury-shadow-lg"
              >
                <Image
                  src={cat.image}
                  alt={`${cat.name} — ${cat.subtitle} luxury fashion`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/30 to-transparent group-hover:from-luxury-black/95 transition-colors duration-500" />
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 lg:p-7">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gold mb-1">{cat.subtitle}</p>
                  <h3 className="text-white text-xl lg:text-2xl font-display tracking-wider uppercase">
                    {cat.name}
                  </h3>
                  <p className="text-white/60 text-xs mt-1 tracking-wider">{cat.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
