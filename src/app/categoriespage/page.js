"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import PageHeading from "@/components/PageHeading";
import QuoteBanner from "@/components/QuoteBanner";
import { useCategories } from "@/lib/useCategories";

const GRID = "grid grid-cols-1 gap-4 min-[26rem]:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4";

export default function CategoriesPage() {
  const { categories, loading, error } = useCategories();

  return (
    <main className="flex-1">
      <SiteHeader />

      <PageHeading title="Shop by category">
        Brand identity, vehicle graphics, signage, promotional print, packaging and
        stationery for startups, SMEs and large organisations across East Africa.
      </PageHeading>

      <div className="page-container space-y-10 pb-12">
        {loading ? (
          <div role="status" aria-label="Loading categories" className={`${GRID} animate-pulse`}>
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-72 rounded-2xl bg-line" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="card p-8 text-center text-muted">
            {error
              ? "We could not load the categories. Please refresh the page and try again."
              : "No categories have been added yet."}
          </p>
        ) : (
          <ul className={GRID}>
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/productspage?category=${category.id}`}
                  className="card group flex h-full flex-col overflow-hidden transition hover:border-brand hover:shadow-lg"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-brand-soft">
                    {category.image && (
                      <img
                        src={category.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="font-semibold text-ink">{category.name}</h2>
                    {category.description && (
                      <p className="mt-1 line-clamp-2 text-sm text-muted">{category.description}</p>
                    )}
                    <span className="mt-auto flex items-center gap-1 pt-3 text-sm font-semibold text-brand">
                      View products <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <QuoteBanner />
      </div>
    </main>
  );
}
