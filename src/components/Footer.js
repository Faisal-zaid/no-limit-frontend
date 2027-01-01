import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";

const LINK = "inline-flex min-h-11 items-center text-sm text-gray-400 hover:text-purple-400 transition";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-8 lg:pr-8">
      <div className="max-w-[76rem] mx-auto flex flex-col gap-8 text-center sm:flex-row sm:justify-between sm:text-left">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">NO LIMIT BRANDS</h2>
          <p className="text-sm text-gray-400 mt-2">
            Shop without limits.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-6 sm:flex sm:gap-16">
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-sm font-semibold">SHOP</h3>
            <Link href="/productspage" className={LINK}>
              Products
            </Link>
            <Link href="/categoriespage" className={LINK}>
              Categories
            </Link>
          </div>

          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-sm font-semibold">COMPANY</h3>
            <a
              href={whatsappUrl("Hello No Limit Brands, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-[76rem] mx-auto border-t border-gray-800 mt-8 pt-5">
        <p className="text-xs text-gray-400 text-center">
          © {new Date().getFullYear()} No Limit Brands. All rights reserved.
        </p>
      </div>
    </footer>
  );
}