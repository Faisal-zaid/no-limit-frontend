import Image from "next/image";
import { rancho, londrina } from "@/app/fonts";
import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";

export default function Hero() {
  return (
    <div className="flex w-full max-w-7xl flex-1 flex-col mx-auto py-4 sm:py-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-8 lg:pr-8 text-brand">

      {/* =====================================================
          HEADER (Mobile & PC Optimized - Top Line Removed)
      ===================================================== */}

      <header className={`${rancho.className} w-full [font-synthesis:none]`}>

        {/* TOP ROW */}
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 sm:grid-cols-[1fr_auto_1fr]">
          <Image
            src="/images/nolimit-logo-trimmed.png"
            alt="No Limit Brands logo"
            width={441}
            height={446}
            sizes="96px"
            preload
            className="w-16 sm:w-20 lg:w-24 h-auto justify-self-start"
          />

          <p className="justify-self-end sm:justify-self-center text-base lg:text-lg tracking-wide">
            NAIROBI, KE
          </p>

          <p className="col-span-2 text-center text-base sm:col-span-1 sm:text-right lg:text-lg tracking-wide">
            CUSTOM BRANDING &amp; MERCHANDISE
          </p>
        </div>

        {/* BOTTOM NAV */}
        <nav aria-label="Primary" className="mt-2 sm:mt-3">
          <ul className="flex flex-wrap justify-center sm:justify-end items-center gap-x-4 sm:gap-x-8 text-lg lg:text-xl tracking-wide">
            <li>
              <Link href="/categoriespage" className="inline-block py-2 underline-offset-4 hover:underline">
                COLLECTIONS
              </Link>
            </li>
            <li aria-hidden="true">@</li>
            <li>
              <Link href="/productspage" className="inline-block py-2 underline-offset-4 hover:underline">
                NO LIMIT BRANDS
              </Link>
            </li>
          </ul>
        </nav>

      </header>

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="grid flex-1 content-center items-center gap-8 mt-4 sm:mt-6 split:grid-cols-2 lg:gap-12">

        {/* LEFT COLUMN: TEXT & CTA */}
        <div className={`${londrina.className} [font-synthesis:none] w-full flex flex-col text-center split:text-left items-center split:items-start`}>

          {/* HEADLINE */}
          <div className="mb-4 sm:mb-6">
            <h1 className="text-brand [text-shadow:0.035em_0.055em_0_var(--color-brand-deep)] text-[clamp(2.5rem,1.25rem+6.5vw,4.5rem)] lg:text-[clamp(3.5rem,min(1rem+4.8vw,11svh),5.75rem)] leading-[0.95] font-black uppercase">
              <span className="block text-balance">No Limit Brands</span>{" "}
              <span className="block text-balance">Crafted for</span>{" "}
              <span className="block">Impact</span>
            </h1>
          </div>

          {/* DESCRIPTION */}
          <div className="text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-normal text-brand-deep max-w-xl text-pretty">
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
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 w-full sm:w-auto">

            <Link
              href="/Services"
              className="
                bg-brand
                text-brand-gold
                border-2
                border-brand
                px-6
                py-3
                rounded-[12px]
                text-sm
                sm:text-base
                text-center
                font-black
                shadow-[2px_3px_0px_#2D0063]
                hover:bg-brand-deep
                hover:text-white
                transition
                w-full
                sm:w-auto
              "
            >
              VISIT SHOP
            </Link>

            <a
              href={whatsappUrl(
                "Hello No Limit Brands, I'd like to inquire about your custom branding and merchandise services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="
                border-2
                border-brand
                text-brand
                bg-white/10
                backdrop-blur-sm
                px-6
                py-3
                rounded-[12px]
                text-center
                text-sm
                sm:text-base
                font-black
                shadow-[2px_3px_0px_#2D0063]
                hover:bg-brand
                hover:text-brand-gold
                transition
                w-full
                sm:w-auto
              "
            >
              CONTACT US
            </a>

          </div>

        </div>

        {/* RIGHT COLUMN: HERO IMAGE */}
        <div className="w-full flex justify-center split:justify-end">
          <Image
            src="/images/latest background2.png"
            alt="Branded merchandise: roll-up banner, flag, umbrella, apron, tote bag, notebook, mug and lanyards"
            width={525}
            height={475}
            sizes="(min-width: 1024px) 36rem, (min-width: 640px) 29rem, 92vw"
            preload
            className="w-full max-w-[26rem] sm:max-w-[32rem] lg:max-w-[36rem] max-h-[75svh] h-auto object-contain drop-shadow-2xl"
          />
        </div>

      </section>

    </div>
  );
}