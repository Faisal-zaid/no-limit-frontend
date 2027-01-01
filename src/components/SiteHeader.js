"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User } from "lucide-react";
import Search from "@/components/Search";
import { useCart } from "@/context/CartContext";

const LINKS = [
  { href: "/Services", label: "Services" },
  { href: "/categoriespage", label: "Categories" },
  { href: "/productspage", label: "Products" },
];

const ICON_LINK =
  "relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2 text-sm font-medium text-ink hover:bg-brand-soft hover:text-brand aria-[current]:text-brand";

export default function SiteHeader() {
  const pathname = usePathname();
  const { cart } = useCart();
  const count = cart.reduce((total, item) => total + Number(item.quantity || 1), 0);
  const current = (href) => (pathname === href ? "page" : undefined);

  return (
    <header className="border-b border-line bg-white">
      <div className="page-container flex flex-wrap items-center gap-x-6 gap-y-3 py-3">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/nolimit-logo-trimmed.png"
            alt="No Limit Brands home"
            width={441}
            height={446}
            sizes="56px"
            className="h-auto w-12 sm:w-14"
          />
        </Link>

        <nav aria-label="Primary" className="order-last w-full md:order-none md:w-auto">
          <ul className="flex gap-1">
            {LINKS.map(({ href, label }) => (
              <li key={href} className="flex-1 md:flex-none">
                <Link
                  href={href}
                  aria-current={current(href)}
                  className="flex min-h-10 items-center justify-center rounded-lg px-3 text-sm font-semibold text-muted hover:text-brand aria-[current]:bg-brand-soft aria-[current]:text-brand"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="order-last w-full lg:order-none lg:ml-auto lg:w-auto lg:max-w-sm lg:flex-1">
          <Suspense fallback={<div className="h-11" />}>
            <Search />
          </Suspense>
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <Link href="/account" aria-current={current("/account")} aria-label="Account" className={ICON_LINK}>
            <User size={20} aria-hidden="true" />
            <span className="hidden xl:inline">Account</span>
          </Link>
          <Link
            href="/cartpage"
            aria-current={current("/cartpage")}
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            className={ICON_LINK}
          >
            <ShoppingCart size={20} aria-hidden="true" />
            <span className="hidden xl:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 rounded-full bg-brand px-1.5 text-center text-xs leading-5 font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <Link href="/login" className="btn btn-primary ml-1 px-4">
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}
