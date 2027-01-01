"use client";

import { whatsappUrl } from "@/lib/contact";
import { useState } from "react";
import Categorydisplay from "@/components/categorydisplay";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import Image from "next/image";

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const consultUrl = whatsappUrl(
    "Hello No Limit Brands! I would like to consult on your branding services."
  );

  return (
    <section className="min-h-screen bg-nolimit-poster">
      <SiteHeader />

      {/* =====================================================
          INTRO
          ===================================================== */}
      <div
        className="
        px-4
        sm:px-6
        pt-8
        sm:pt-10
        text-center
      "
      >
        {/* CATEGORY BADGE */}
        <button
          className="
          inline-flex
          items-center
          gap-2
          border
          border-purple-700
          rounded-full
          px-4
          py-2
          bg-purple-600
          text-white
        "
        >
          <Image
            src="/images/star.png"
            alt="Categories"
            width={20}
            height={20}
          />

          <span>Services</span>
        </button>

        {/* HEADING */}
        <h2
          className="
          font-bold
          text-xl
          sm:text-2xl
          mt-4
        "
        >
          Professional Branding Services
        </h2>

        {/* DESCRIPTION */}
        <p
          className="
          mt-3
          text-sm
          sm:text-base
          leading-relaxed
          max-w-4xl
          mx-auto
        "
        >
          <span className="font-bold">No Limit Brands</span> delivers
          high-impact branding solutions across{" "}
          <span className="font-bold">Nairobi, Kenya, and East Africa</span>
          <br className="hidden sm:block" />
          specializing in{" "}
          <span className="font-bold">complete brand identity</span>{" "}
          development, corporate branding, vehicle wraps and matatu graphics,
          professional signage, promotional printing, packaging design, and
          corporate stationery for ambitious startups, SMEs, and enterprise
          corporations.
        </p>
      </div>

      {/* =====================================================
          CATEGORIES
          ===================================================== */}
      <div
        className="
        px-4
        sm:px-6
        lg:px-8
        py-8
      "
      >
        <div
          className="
          border
          border-gray-200
          rounded-xl
          p-4
          sm:p-6
          bg-white
        "
        >
          <Categorydisplay onSelectCategory={setSelectedCategory} />
        </div>

        {/* =================================================
            CONTACT
            ================================================= */}
        <div
          className="
          border
          border-gray-200
          rounded-xl
          p-5
          sm:p-6
          bg-white
          mt-8
          flex
          flex-col
          items-center
          text-center
        "
        >
          <h2
            className="
            font-bold
            text-lg
            sm:text-xl
          "
          >
            Ready to Transform Your Brand?
          </h2>

          <p
            className="
            mt-1
            text-sm
            sm:text-base
            text-gray-600
          "
          >
            Contact us for a free consultation
          </p>

          <Link
            href={consultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              mt-4
              px-6
              py-3
              bg-green-600
              text-white
              font-semibold
              rounded-lg
              shadow-md
              hover:bg-green-700
              transition
              w-full
              sm:w-auto
            "
          >
            <span className="text-lg">WhatsApp</span>
            Chat with Us
          </Link>
        </div>
      </div>
    </section>
  );
}
