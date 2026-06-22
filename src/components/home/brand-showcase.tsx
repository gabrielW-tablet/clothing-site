const brands = [
  "Gucci",
  "Dolce & Gabbana",
  "Balenciaga",
  "Fendi",
  "Louis Vuitton",
  "Prada",
  "Versace",
  "Chanel",
  "Dior",
  "Calisstus",
];

export function BrandShowcase() {
  return (
    <section className="py-10 border-y border-page-dark/40 overflow-hidden bg-surface">
      <div className="marquee-track flex gap-14 sm:gap-20 items-center whitespace-nowrap">
        {[...brands, ...brands].map((brand, i) => (
          <span
            key={i}
            className="text-lg sm:text-xl md:text-2xl font-display font-light tracking-[0.15em] uppercase text-gray-400"
          >
            {brand}
          </span>
        ))}
      </div>
    </section>
  );
}
