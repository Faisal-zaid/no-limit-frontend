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

export default function HeroShowcase() {
  return (
    <div className="relative aspect-[1079/976] w-full max-w-[min(26rem,83svh)] sm:max-w-[min(32rem,83svh)] lg:max-w-[min(36rem,83svh)]">
      <div className="absolute inset-0">
        <Layer
          name="main"
          preload
          alt="Branded merchandise: roll-up banner, flag, umbrella, notebook, mug and lanyards"
        />
      </div>
      <div className="absolute inset-0">
        <Layer name="apron" alt="Branded apron" />
      </div>
      <div className="absolute inset-0">
        <Layer name="tote" alt="Branded tote bag" />
      </div>
    </div>
  );
}
