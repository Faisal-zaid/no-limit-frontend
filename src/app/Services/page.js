"use client";

import { useState, useEffect } from "react";
import Categories from "@/components/Category";
import Categorydescription from "@/components/Categorydes";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <section className="min-h-screen bg-nolimit-poster">
      <SiteHeader />

      {/* ================= SERVICES CONTENT ================= */}

      <div
        className="
        mx-[3%]
        mt-6
        lg:mt-[3%]
      "
      >
        {/* =====================================================
            MOBILE VERSION
            ===================================================== */}

        <div className="lg:hidden">
          {/* SHOW CATEGORIES WHEN NOTHING IS SELECTED */}

          {!selectedCategory && (
            <div
              className="
              border
              rounded-[15px]
              w-full
              bg-white
            "
            >
              <h2
                className="
                border-b
                px-6
                py-3
                font-semibold
                text-lg
              "
              >
                Services
              </h2>

              <div className="py-4">
                <div
                  className="
                  flex
                  justify-center
                "
                >
                  <Categories onSelectCategory={setSelectedCategory} />
                </div>

                <div
                  className="
                  flex
                  justify-center
                  mb-3
                "
                >
                  <Link
                    href="/categoriespage"
                    className="
                      mt-3
                      px-3
                      py-1
                      bg-purple-600
                      text-white
                      rounded-[6px]
                      hover:bg-white
                      hover:text-purple-600
                      cursor-pointer
                      border
                      border-purple-600
                    "
                  >
                    View all Services
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* SHOW DESCRIPTION AFTER CATEGORY IS SELECTED */}

          {selectedCategory && (
            <div
              className="
              w-full
              border
              border-gray-200
              rounded-xl
              shadow-sm
              overflow-hidden
              bg-white
            "
            >
              {/* BACK BUTTON */}

              <div
                className="
                p-4
                border-b
              "
              >
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="
                    text-purple-600
                    hover:text-purple-800
                    font-medium
                  "
                >
                  ← Back to Categories
                </button>
              </div>

              {/* CATEGORY DESCRIPTION */}

              <Categorydescription selectedCategory={selectedCategory} />
            </div>
          )}
        </div>

        {/* =====================================================
            DESKTOP VERSION
            ===================================================== */}

        <div
          className="
          hidden
          lg:flex
          border
          rounded-[20px]
          gap-6
          bg-white/80
          backdrop-blur-sm
        "
        >
          {/* ================= CATEGORIES ================= */}

          <div
            className="
            border
            rounded-[15px]
            lg:min-w-[280px]
            lg:ml-7
            lg:mr-7
            lg:mt-[3%]
            lg:mb-[3%]
            bg-white
          "
          >
            <h2
              className="
              border-b
              px-6
              py-3
              font-semibold
              text-lg
            "
            >
              Services
            </h2>

            <div>
              <div className="w-full px-4 py-4">
                <Categories onSelectCategory={setSelectedCategory} />
              </div>

              <div
                className="
                flex
                justify-center
                mb-3
              "
              >
                <Link
                  href="/categoriespage"
                  className="
                    mt-3
                    px-3
                    py-1
                    bg-purple-600
                    text-white
                    rounded-[6px]
                    hover:bg-white
                    hover:text-purple-600
                    cursor-pointer
                    border
                    border-purple-600
                  "
                >
                  View all Categories
                </Link>
              </div>
            </div>
          </div>

          {/* ================= CATEGORY DESCRIPTION ================= */}

          <div
            className="
            flex-1
            border
            border-gray-200
            rounded-xl
            shadow-sm
            overflow-hidden
            mr-7
            mt-[3%]
            mb-[3%]
            bg-white
          "
          >
            <Categorydescription selectedCategory={selectedCategory} />
          </div>
        </div>
      </div>
    </section>
  );
}
