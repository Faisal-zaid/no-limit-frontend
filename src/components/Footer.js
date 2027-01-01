import Link from "next/link";
import { whatsappUrl } from "@/lib/contact";

const LINK = "py-1.5 text-sm text-gray-400 hover:text-purple-400 transition";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white px-6 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">NO LIMIT BRANDS</h2>
          <p className="text-sm text-gray-400 mt-2">
            Shop without limits.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-10">
          <div className="flex flex-col items-start gap-1">
            <h3 className="text-sm font-semibold">SHOP</h3>
            <Link href="/productspage" className={LINK}>
              Products
            </Link>
            <Link href="/categoriespage" className={LINK}>
              Categories
            </Link>
          </div>

          <div className="flex flex-col items-start gap-1">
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
      <div className="max-w-6xl mx-auto border-t border-gray-800 mt-8 pt-5">
        <p className="text-xs text-gray-400 text-center">
          © {new Date().getFullYear()} No Limit Brands. All rights reserved.
        </p>
      </div>
    </footer>
  );
}