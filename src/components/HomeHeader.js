import Image from "next/image";
import Link from "next/link";
import { rancho } from "@/app/fonts";

export default function HomeHeader() {
  return (
    <header className={`${rancho.className} w-full [font-synthesis:none]`}>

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
      </div>

    </header>
  );
}
