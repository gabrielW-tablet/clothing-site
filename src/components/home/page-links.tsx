import Link from "next/link";
import { ArrowRight, Grid3X3, Sparkles, ImageIcon, Info } from "lucide-react";

const pages = [
  {
    href: "/collections",
    title: "Collections",
    desc: "Browse Children, Teenagers, Youths & Adults",
    icon: Grid3X3,
  },
  {
    href: "/featured",
    title: "Featured",
    desc: "Curated luxury picks & auto-sliding showcase",
    icon: Sparkles,
  },
  {
    href: "/gallery",
    title: "Gallery",
    desc: "Professional fashion photography lookbook",
    icon: ImageIcon,
  },
  {
    href: "/about",
    title: "About",
    desc: "Our story, vision & craftsmanship",
    icon: Info,
  },
];

export function PageLinks() {
  return (
    <section className="py-16 lg:py-24 page-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Explore</p>
          <h2 className="font-display text-3xl sm:text-4xl font-light">Visit Our Pages</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pages.map((page) => {
            const Icon = page.icon;
            return (
              <Link
                key={page.href}
                href={page.href}
                className="group bg-surface-elevated border border-page-dark/50 p-6 lg:p-8 luxury-shadow hover:border-gold/60 hover:luxury-shadow-lg transition-all duration-300"
              >
                <Icon size={24} className="text-gold mb-4" />
                <h3 className="font-display text-xl tracking-wide mb-2 group-hover:text-gold transition-colors">
                  {page.title}
                </h3>
                <p className="text-sm text-luxury-muted leading-relaxed mb-4">{page.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-gold">
                  View Page <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
