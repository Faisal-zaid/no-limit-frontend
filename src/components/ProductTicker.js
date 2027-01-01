const PRODUCTS = [
  "Roll-up banners",
  "Umbrellas",
  "Vehicle stickers",
  "Notebooks",
  "Mugs",
  "Pens",
];

// The list is rendered twice so the loop has no visible seam.
export default function ProductTicker() {
  return (
    <div className="group relative z-10 flex overflow-hidden border-y border-honey/25 bg-white/60 py-4 text-sm font-semibold uppercase tracking-widest text-brand-deep backdrop-blur">
      {[false, true].map((duplicate) => (
        <ul
          key={String(duplicate)}
          aria-hidden={duplicate || undefined}
          className={`flex min-w-full shrink-0 items-center justify-around motion-safe:animate-marquee group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] ${duplicate ? "motion-reduce:hidden" : "motion-reduce:flex-wrap"}`}
        >
          {PRODUCTS.map((product) => (
            <li key={product} className="flex items-center gap-12 px-6 whitespace-nowrap">
              {product}
              <span aria-hidden="true" className="size-1.5 rounded-full bg-honey" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
