import Link from "next/link";
import HomeHeader from "@/components/HomeHeader";
import HeroShowcase from "@/components/HeroShowcase";
import { whatsappUrl } from "@/lib/contact";

const BUTTON =
  "inline-flex min-h-13 w-full items-center justify-center rounded-xl border-2 border-brand px-8 text-lg font-black shadow-[2px_3px_0px_var(--color-brand-deep)] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:transition-none sm:w-auto";

export default function Hero() {
  return (
    <div className="flex w-full max-w-7xl flex-1 flex-col mx-auto py-4 sm:py-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-8 lg:pr-8 text-ink">

      <HomeHeader />

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="grid flex-1 content-center items-center gap-8 mt-4 sm:mt-6 split:grid-cols-2 lg:gap-12">

        {/* LEFT COLUMN: TEXT & CTA */}
        <div className="w-full flex flex-col text-center split:text-left items-center split:items-start">

          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-honey/40 bg-white/70 px-4 py-1.5 text-sm font-semibold text-brand-deep motion-safe:animate-rise-in">
            <span aria-hidden="true" className="size-2 rounded-full bg-honey" />
            Custom branding &amp; merchandise · Nairobi, KE
          </p>

          {/* HEADLINE */}
          <h1 className="mb-5 text-[clamp(2.5rem,1.4rem+4.6vw,4.75rem)] leading-[1.02] font-extrabold tracking-tight text-balance text-brand-deep motion-safe:animate-rise-in [animation-delay:120ms]">
            No Limit Brands, crafted for{" "}
            <span className="bg-[linear-gradient(transparent_68%,rgb(233_168_32/0.45)_68%)] text-brand">
              impact
            </span>
          </h1>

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
            <Link href="/Services" className={`${BUTTON} relative overflow-hidden bg-brand text-brand-gold hover:bg-brand-deep hover:text-white`}>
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
              className={`${BUTTON} text-brand bg-white/20 hover:bg-brand hover:text-brand-gold`}
            >
              CONTACT US
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: HERO IMAGE */}
        <div className="w-full flex justify-center split:justify-end">
          <HeroShowcase />
        </div>

      </section>

    </div>
  );
}