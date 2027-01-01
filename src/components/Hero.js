import Link from "next/link";
import HomeHeader from "@/components/HomeHeader";
import HeroShowcase from "@/components/HeroShowcase";
import { whatsappUrl } from "@/lib/contact";
import { FEATURES } from "@/lib/features";

const BUTTON =
  "inline-flex min-h-13 w-full items-center justify-center rounded-xl border-2 border-brand px-8 text-lg font-black shadow-[2px_3px_0px_var(--color-brand-deep)] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:transition-none sm:w-auto";

export default function Hero() {
  return (
    <div className="flex w-full max-w-7xl flex-1 flex-col mx-auto py-4 sm:py-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-8 lg:pr-8 text-brand">

      <HomeHeader />

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="grid flex-1 content-center items-center gap-8 mt-4 sm:mt-6 split:grid-cols-2 lg:gap-12">

        {/* LEFT COLUMN: TEXT & CTA */}
        <div className="w-full flex flex-col text-center split:text-left items-center split:items-start">

          {/* HEADLINE */}
          <div className="mb-4 sm:mb-6">
            <h1 className="text-brand [text-shadow:0.035em_0.055em_0_var(--color-brand-deep)] text-[clamp(2.25rem,1.25rem+4.5vw,3.75rem)] leading-[1.02] split:max-lg:text-[clamp(1.75rem,4vw,2.5rem)] tracking-tight font-black uppercase">
              <span className="block text-balance motion-safe:animate-rise-in">No Limit Brands</span>{" "}
              <span className="block text-balance motion-safe:animate-rise-in [animation-delay:120ms]">Crafted for</span>{" "}
              <span className="block motion-safe:animate-rise-in [animation-delay:240ms]">Impact</span>
            </h1>
          </div>

          {/* DESCRIPTION */}
          <div className="text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-normal text-brand-deep max-w-xl text-pretty motion-safe:animate-rise-in [animation-delay:360ms]">
            <p>
              Delivering custom print and branding experiences that blend
              visual clarity with premium production. Built for brands,
              events, and businesses that aim to lead rather than follow.
              Each order is executed with extreme attention to detail —
              focusing on material durability, vibrant color output, and
              seamless design integration.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 w-full sm:w-auto motion-safe:animate-rise-in [animation-delay:480ms]">
            <Link href="/Services" className={`${BUTTON} relative overflow-hidden bg-brand text-cream hover:bg-brand-deep`}>
              VISIT SHOP
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/30 motion-safe:animate-shine"
              />
            </Link>

            <a
              href={whatsappUrl(
                "Hello No Limit Brands, I'd like to inquire about your custom branding and merchandise services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} text-brand bg-white/50 hover:bg-brand hover:text-cream`}
            >
              CONTACT US
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-brand-deep split:justify-start motion-safe:animate-rise-in [animation-delay:600ms]">
            {FEATURES.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon size={16} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT COLUMN: HERO IMAGE */}
        <div className="w-full flex justify-center split:justify-end">
          <HeroShowcase />
        </div>

      </section>

    </div>
  );
}