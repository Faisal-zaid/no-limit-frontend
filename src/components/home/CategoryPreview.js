"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import { useCategories } from "@/lib/useCategories";

export default function CategoryPreview() {
  const { categories, loading } = useCategories();

  if (!loading && categories.length === 0) return null;

  return (
    <section aria-labelledby="categories-title" className="reveal page-container py-14 sm:py-20">
      <SectionHeading id="categories-title" eyebrow="Collections" title="What we can brand for you" />

      {loading && (
        <div role="status" aria-label="Loading collections" className="grid animate-pulse grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-48 rounded-2xl bg-line sm:h-64" />
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {categories.slice(0, 4).map((category) => (
          <li key={category.id}>
            <Link
              href={`/productspage?category=${category.id}`}
              className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="aspect-[4/3] bg-brand-soft">
                {category.image && (
                  <img src={category.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
              <h3 className="p-4 font-semibold break-words text-ink">{category.name}</h3>
            </Link>
          </li>
        ))}
      </ul>

      <Link href="/categoriespage" className="btn btn-secondary mt-8 rounded-full">
        See all collections <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
