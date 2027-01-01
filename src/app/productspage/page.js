"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import PageHeading from "@/components/PageHeading";
import Productdisplay from "@/components/Productdisplay";
import { useCategories } from "@/lib/useCategories";

export default function ProductsPage() {
  return (
    <main className="flex-1">
      <SiteHeader />
      <PageHeading title="Products">Pick a product, make it yours, and pay with M-Pesa.</PageHeading>
      <Suspense fallback={<p className="page-container pb-12 text-muted">Loading products…</p>}>
        <Shop />
      </Suspense>
    </main>
  );
}

// The chosen category lives in the URL, so it can be linked to and survives a refresh.
function Shop() {
  const router = useRouter();
  const params = useSearchParams();
  const { categories } = useCategories();
  const selectedId = params.get("category");
  const selectedCategory = categories.find((category) => String(category.id) === selectedId);

  function select(id) {
    const query = params.get("q");
    const next = new URLSearchParams();
    if (id) next.set("category", id);
    if (query) next.set("q", query);
    const text = next.toString();
    router.push(text ? `/productspage?${text}` : "/productspage", { scroll: false });
  }

  return (
    <div className="page-container pb-12">
      <div role="group" aria-label="Filter by category" className="scrollbar-hide -mx-1 mb-6 flex gap-2 overflow-x-auto p-1">
        <button type="button" onClick={() => select(null)} aria-current={selectedId ? undefined : "true"} className="chip">
          All products
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => select(category.id)}
            aria-current={String(category.id) === selectedId ? "true" : undefined}
            className="chip"
          >
            {category.name}
          </button>
        ))}
      </div>

      <Productdisplay categoryId={selectedId} categoryName={selectedCategory?.name} />
    </div>
  );
}
