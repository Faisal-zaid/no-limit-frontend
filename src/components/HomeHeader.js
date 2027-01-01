"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

const ICON_LINK =
  "relative inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-brand-soft hover:text-brand";

export default function HomeHeader() {
  const { cart } = useCart();
  const count = cart.reduce((total, item) => total + Number(item.quantity || 1), 0);

  return (
    <header className="w-full font-bold">

      {/* TOP ROW */}
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 sm:grid-cols-[auto_1fr_auto] sm:gap-x-8">
        <Image
          src="/images/nolimit-logo-trimmed.png"
          alt="No Limit Brands logo"
          width={441}
          height={446}
          sizes="96px"
          preload
          className="w-16 sm:w-20 lg:w-24 h-auto justify-self-start sm:row-span-2"
        />

        <p className="justify-self-end sm:justify-self-center text-base lg:text-lg tracking-wide">
          NAIROBI, KE
        </p>

        <p className="col-span-2 text-center text-base sm:col-span-1 sm:text-right lg:text-lg tracking-wide">
          CUSTOM BRANDING &amp; MERCHANDISE
        </p>

        {/* BOTTOM NAV */}
        <nav aria-label="Primary" className="col-span-2 sm:col-start-2">
          <ul className="flex flex-wrap justify-center sm:justify-end items-center gap-x-1.5 sm:gap-x-4 lg:gap-x-8 text-[0.8125rem] sm:text-base lg:text-lg sm:tracking-wide">
            <li>
              <Link href="/Services" className="inline-block py-2 underline-offset-4 hover:underline">
                SERVICES
              </Link>
            </li>
            <li aria-hidden="true">@</li>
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
            <li aria-hidden="true" className="hidden sm:block">@</li>
            <li className="flex w-full items-center justify-center gap-1 sm:w-auto">
              <Link href="/account" aria-label="Account" className={ICON_LINK}>
                <User size={20} aria-hidden="true" />
              </Link>
              <Link href="/cartpage" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`} className={ICON_LINK}>
                <ShoppingCart size={20} aria-hidden="true" />
                {count > 0 && (
                  <span className="absolute top-0 right-0 min-w-5 rounded-full bg-brand px-1.5 text-center text-xs leading-5 text-white">
                    {count}
                  </span>
                )}
              </Link>
              <Link href="/login" className="inline-block px-2 py-2 underline-offset-4 hover:underline">
                SIGN IN
              </Link>
            </li>
          </ul>
        </nav>
      </div>

    </header>
  );
}
