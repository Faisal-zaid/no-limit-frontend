import Image from "next/image";

// All three layers share one 1079x976 canvas, so stacking them rebuilds the scene.
const SIZES = "(min-width: 1024px) 36rem, (min-width: 640px) 32rem, 92vw";

function Layer({ name, alt = "", preload = false }) {
  return (
    <Image
      src={`/images/hero/${name}.webp`}
      alt={alt}
      width={1079}
      height={976}
      sizes={SIZES}
      preload={preload}
      loading={preload ? undefined : "eager"}
      className="h-auto w-full drop-shadow-xl"
    />
  );
}

const SPARKLES = [
  "left-[22%] top-[4%] w-6 text-white",
  "right-[4%] top-[42%] w-5 text-brand [animation-delay:1.1s]",
  "left-[-1%] top-[50%] w-4 text-white [animation-delay:2s]",
  "right-[16%] bottom-[-1%] w-6 text-brand-gold [animation-delay:0.6s]",
];

export default function HeroShowcase() {
  return (
    <div className="relative isolate aspect-[1079/976] w-full max-w-[min(26rem,83svh)] sm:max-w-[min(32rem,83svh)] lg:max-w-[min(36rem,83svh)]">
      {/* slow poster sunburst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[12%] -z-20 rounded-full bg-[repeating-conic-gradient(rgb(255_255_255/0.22)_0deg_7deg,transparent_7deg_20deg)] [mask-image:radial-gradient(closest-side,black_35%,transparent)] motion-safe:animate-sunburst"
      />

      {/* soft floor so the products do not look like they float in space */}
      <div aria-hidden="true" className="absolute inset-x-[2%] bottom-0 h-[16%] rounded-[50%] bg-white/35 blur-xl -z-10" />

      <div className="absolute inset-0 motion-safe:animate-pop-in">
        <Layer
          name="main"
          preload
          alt="Branded merchandise: roll-up banner, flag, umbrella, notebook, mug and lanyards"
        />
      </div>
      <div className="absolute inset-0 motion-safe:animate-drop-in [animation-delay:350ms]">
        {/* pivots on the hanger hook */}
        <div className="origin-[15.9%_10%] motion-safe:animate-swing">
          <Layer name="apron" alt="Branded apron" />
        </div>
      </div>
      <div className="absolute inset-0 motion-safe:animate-drop-in [animation-delay:550ms]">
        <div className="motion-safe:animate-float">
          <Layer name="tote" alt="Branded tote bag" />
        </div>
      </div>

      {SPARKLES.map((position) => (
        <svg
          key={position}
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={`pointer-events-none absolute hidden motion-safe:block motion-safe:animate-twinkle ${position}`}
        >
          <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0Z" />
        </svg>
      ))}
    </div>
  );
}
