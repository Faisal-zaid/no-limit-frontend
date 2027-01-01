"use client";

import { useEffect, useRef } from "react";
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

// Writes the pointer position (-1 to 1) into CSS variables; layers move by depth.
function usePointerParallax() {
  const ref = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    let frame = 0;

    function onMove(event) {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = (event.clientY / window.innerHeight) * 2 - 1;
        ref.current?.style.setProperty("--px", x.toFixed(3));
        ref.current?.style.setProperty("--py", y.toFixed(3));
      });
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

const depth = (pixels) => ({
  translate: `calc(var(--px, 0) * ${pixels}px) calc(var(--py, 0) * ${pixels}px)`,
  transition: "translate 0.4s ease-out",
});

export default function HeroShowcase() {
  const ref = usePointerParallax();

  return (
    <div ref={ref} className="relative isolate aspect-[1079/976] w-full max-w-[min(26rem,83svh)] sm:max-w-[min(32rem,83svh)] lg:max-w-[min(36rem,83svh)]">
      {/* quiet halo that lifts the products off the background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-[4%] -z-20 rounded-full bg-[radial-gradient(closest-side,white_45%,rgb(255_255_255/0.5)_70%,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -inset-[3%] -z-20 rounded-full border border-honey/30" />

      {/* soft floor so the products do not look like they float in space */}
      <div aria-hidden="true" className="absolute inset-x-[2%] bottom-0 h-[16%] rounded-[50%] bg-brand-deep/10 blur-2xl -z-10" />

      <div className="absolute inset-0" style={depth(6)}>
        <div className="absolute inset-0 motion-safe:animate-pop-in">
          <Layer
            name="main"
            preload
            alt="Branded merchandise: roll-up banner, flag, umbrella, notebook, mug and lanyards"
          />
        </div>
      </div>
      <div className="absolute inset-0" style={depth(14)}>
        <div className="absolute inset-0 motion-safe:animate-drop-in [animation-delay:350ms]">
          {/* pivots on the hanger hook */}
          <div className="origin-[15.9%_10%] motion-safe:animate-swing">
            <Layer name="apron" alt="Branded apron" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0" style={depth(18)}>
        <div className="absolute inset-0 motion-safe:animate-drop-in [animation-delay:550ms]">
          <div className="motion-safe:animate-float">
            <Layer name="tote" alt="Branded tote bag" />
          </div>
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
