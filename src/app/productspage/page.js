"use client";

import { useState, useEffect } from "react";
import Productdisplay from "@/components/Productdisplay";
import SiteHeader from "@/components/SiteHeader";
import Image from "next/image";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/category`,
        );

        if (!response.ok) {
          throw new Error("Failed to load categories");
        }

        const data = await response.json();

        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load categories:", error);
      }
    }

    loadCategories();
  }, []);

  return (
    <section className="min-h-screen bg-nolimit-poster">
      <SiteHeader />

      {/* =====================================================
          PAGE INTRO
      ====================================================== */}

      <div
        className="
        pt-8
        sm:pt-10
        px-4
        text-center
      "
      >
        {/* PRODUCTS BADGE */}

        <button
          className="
            border
            py-2
            px-4
            rounded-[30px]
            border-purple-700
            bg-purple-600
            text-white
          "
        >
          <span
            className="
            flex
            items-center
            gap-2
          "
          >
            <Image
              src="/images/star.png"
              alt="Products"
              width={25}
              height={25}
            />

            <span>Products</span>
          </span>
        </button>

        {/* TITLE */}

        <h2
          className="
          font-bold
          text-[22px]
          sm:text-[25px]
          mt-3
        "
        >
          Shop by Category
        </h2>

        {/* DESCRIPTION */}

        <p
          className="
          text-sm
          sm:text-base
          mt-2
          max-w-2xl
          mx-auto
          px-2
        "
        >
          Check our Products by Category to find what you would like
        </p>
      </div>

      {/* =====================================================
          SHOP CONTENT
      ====================================================== */}

      <div
        className="
        w-full
        gap-6
        flex
        flex-col
        lg:flex-row
        p-4
        lg:p-6
        shadow-sm
      "
      >
        {/* =====================================================
            LEFT SIDEBAR
        ====================================================== */}

        <div
          className={`
            border
            w-full
            lg:w-[20%]
            border-gray-200
            rounded-xl
            p-4
            bg-white

            ${selectedCategory ? "hidden lg:block" : "block"}
          `}
        >
          {/* SIDEBAR TITLE */}

          <p
            className="
            font-bold
            text-[15px]
          "
          >
            Browse by Category
          </p>

          <p
            className="
            text-[12px]
            mt-2
            mb-4
            text-gray-500
          "
          >
            Filter according to what interests you
          </p>

          {/* =================================================
              CATEGORY LIST
          ================================================= */}

          <div
            className="
            mt-2
            space-y-3
          "
          >
            {categories.length === 0 ? (
              <p
                className="
                text-sm
                text-gray-500
                text-center
                py-6
              "
              >
                No categories available.
              </p>
            ) : (
              categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category)}
                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    sm:gap-4
                    p-3
                    bg-white
                    border
                    border-gray-200
                    rounded-xl
                    shadow-sm
                    text-left
                    hover:border-purple-500
                    hover:bg-purple-50
                    transition-all
                    duration-200
                    active:scale-[0.98]
                  "
                >
                  {/* =========================================
                      CATEGORY IMAGE
                  ========================================= */}

                  <div
                    className="
                    w-14
                    h-14
                    sm:w-16
                    sm:h-16
                    flex-shrink-0
                    overflow-hidden
                    rounded-lg
                    bg-gray-100
                  "
                  >
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />
                    ) : (
                      <div
                        className="
                        w-full
                        h-full
                        flex
                        items-center
                        justify-center
                        text-gray-400
                        text-xs
                      "
                      >
                        No image
                      </div>
                    )}
                  </div>

                  {/* =========================================
                      CATEGORY NAME
                  ========================================= */}

                  <div
                    className="
                    flex-1
                    min-w-0
                  "
                  >
                    <h3
                      className="
                      font-semibold
                      text-gray-900
                      text-sm
                      sm:text-base
                      truncate
                    "
                    >
                      {category.name}
                    </h3>

                    <p
                      className="
                      text-xs
                      text-gray-500
                      mt-1
                    "
                    >
                      View products
                    </p>
                  </div>

                  {/* =========================================
                      ARROW
                  ========================================= */}

                  <div
                    className="
                    text-purple-600
                    text-xl
                    pr-1
                    flex-shrink-0
                  "
                  >
                    →
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* =====================================================
            PRODUCTS
        ====================================================== */}

        <div
          className={`
            bg-white
            border
            border-gray-200
            rounded-xl
            shadow-sm
            overflow-hidden
            w-full
            lg:flex-1

            ${!selectedCategory ? "hidden lg:block" : "block"}
          `}
        >
          {/* =================================================
              MOBILE BACK BUTTON
          ================================================= */}

          {selectedCategory && (
            <div
              className="
              lg:hidden
              p-4
              border-b
              bg-gray-50
            "
            >
              <button
                onClick={() => setSelectedCategory(null)}
                className="
                  text-purple-600
                  font-semibold
                  hover:text-purple-800
                  flex
                  items-center
                  gap-1
                "
              >
                ← Back to Categories
              </button>
            </div>
          )}

          {/* =================================================
              PRODUCT DISPLAY
          ================================================= */}

          <Productdisplay selectedCategory={selectedCategory} />
        </div>
      </div>
    </section>
  );
}
