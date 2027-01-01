const PRODUCTS = [
  "Roll-up banners",
  "Teardrop flags",
  "Umbrellas",
  "Aprons",
  "Tote bags",
  "Notebooks",
  "Mugs",
  "Lanyards",
];

// The list is rendered twice so the loop has no visible seam.
export default function ProductTicker() {
  return (
    <div className="group relative z-10 flex overflow-hidden bg-brand py-3 text-lg font-bold uppercase tracking-wide text-brand-gold">
      {[false, true].map((duplicate) => (
        <ul
          key={String(duplicate)}
          aria-hidden={duplicate || undefined}
          className={`flex min-w-full shrink-0 items-center justify-around motion-safe:animate-marquee group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] ${duplicate ? "motion-reduce:hidden" : "motion-reduce:flex-wrap"}`}
        >
          {PRODUCTS.map((product) => (
            <li key={product} className="flex items-center gap-6 px-3 whitespace-nowrap">
              {product}
              <span aria-hidden="true" className="text-white">✦</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
