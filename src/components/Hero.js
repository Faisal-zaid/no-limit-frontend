import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import HomeHeader from "@/components/HomeHeader";
import HeroShowcase from "@/components/HeroShowcase";
import { whatsappUrl } from "@/lib/contact";
import { FEATURES } from "@/lib/features";

const BUTTON =
  "group inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border px-7 text-base font-semibold transition sm:w-auto";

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
          <h1 className="mb-5 text-[clamp(2.25rem,1.4rem+3.6vw,3.75rem)] split:max-lg:text-[2.25rem] leading-[1.02] font-extrabold tracking-tight text-balance text-brand-deep motion-safe:animate-rise-in [animation-delay:120ms]">
            <span className="block">No Limit Brands,</span> crafted for{" "}
            <span className="bg-[linear-gradient(transparent_68%,rgb(233_168_32/0.45)_68%)] text-brand">
              impact
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="max-w-xl text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-relaxed text-pretty text-muted motion-safe:animate-rise-in [animation-delay:240ms]">
            Custom print and branding for brands, events and businesses that aim
            to lead. Every order is made with close attention to durable
            materials, rich colour and clean design.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 w-full sm:w-auto motion-safe:animate-rise-in [animation-delay:360ms]">
            <Link href="/Services" className={`${BUTTON} border-brand bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-deep`}>
              Visit shop
              <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>

            <a
              href={whatsappUrl(
                "Hello No Limit Brands, I'd like to inquire about your custom branding and merchandise services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} border-line bg-white text-ink hover:border-brand hover:text-brand`}
            >
              <MessageCircle size={18} aria-hidden="true" />
              Contact us
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted split:justify-start motion-safe:animate-rise-in [animation-delay:480ms]">
            {FEATURES.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon size={16} aria-hidden="true" className="text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* HERO IMAGE: above the text on small screens, right column on wide ones */}
        <div className="order-first w-full flex justify-center split:order-none split:justify-end">
          <HeroShowcase />
        </div>

      </section>

    </div>
  );
}