"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINK =
  "flex min-h-10 items-center justify-center rounded-full px-4 text-sm font-semibold text-ink transition-colors hover:bg-brand-soft hover:text-brand";

const ICON_LINK =
  "relative inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-brand-soft hover:text-brand";

export default function HomeHeader() {
  const { cart } = useCart();
  const count = cart.reduce((total, item) => total + Number(item.quantity || 1), 0);

  return (
    <header className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-3xl border border-white/70 bg-white/70 px-4 py-2 shadow-sm backdrop-blur md:rounded-full md:px-6">
      <Link href="/" className="shrink-0">
        <Image
          src="/images/nolimit-logo-trimmed.png"
          alt="No Limit Brands home"
          width={441}
          height={446}
          sizes="64px"
          preload
          className="h-auto w-12 sm:w-14"
        />
      </Link>

      <nav aria-label="Primary" className="order-last w-full md:order-none md:w-auto">
        <ul className="flex justify-center gap-1">
          <li>
            <Link href="/Services" className={NAV_LINK}>Services</Link>
          </li>
          <li>
            <Link href="/categoriespage" className={NAV_LINK}>Collections</Link>
          </li>
          <li>
            <Link href="/productspage" className={NAV_LINK}>Products</Link>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-1">
        <Link href="/account" aria-label="Account" className={ICON_LINK}>
          <User size={20} aria-hidden="true" />
        </Link>
        <Link href="/cartpage" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`} className={ICON_LINK}>
          <ShoppingCart size={20} aria-hidden="true" />
          {count > 0 && (
            <span className="absolute top-0 right-0 min-w-5 rounded-full bg-brand px-1.5 text-center text-xs leading-5 font-bold text-white">
              {count}
            </span>
          )}
        </Link>
        <Link href="/login" className="btn btn-primary ml-1 rounded-full">Sign in</Link>
      </div>
    </header>
  );
}
