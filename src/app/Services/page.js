"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, PenTool, RefreshCw } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import PageHeading from "@/components/PageHeading";
import QuoteBanner from "@/components/QuoteBanner";
import { useCategories } from "@/lib/useCategories";
import { whatsappUrl } from "@/lib/contact";

const FEATURES = [
  { Icon: PenTool, label: "Expert designers" },
  { Icon: RefreshCw, label: "Unlimited revisions" },
  { Icon: Clock, label: "Fast turnaround" },
];

export default function Services() {
  const { categories, loading, error } = useCategories();
  const [selectedId, setSelectedId] = useState(null);
  const active = categories.find((category) => category.id === selectedId) ?? categories[0];

  return (
    <main className="flex-1">
      <SiteHeader />

      <PageHeading title="Our services">
        Custom print, branding and merchandise for businesses and events across Kenya.
        Choose a service to see what we can make for you.
      </PageHeading>

      <div className="page-container space-y-10 pb-12">
        {loading ? (
          <div role="status" aria-label="Loading services" className="grid animate-pulse gap-6 lg:grid-cols-[17rem_1fr]">
            <div className="h-11 rounded-xl bg-line lg:h-72" />
            <div className="h-96 rounded-2xl bg-line" />
          </div>
        ) : !active ? (
          <p className="card p-8 text-center text-muted">
            {error
              ? "We could not load our services. Please refresh the page and try again."
              : "No services have been added yet."}
          </p>
        ) : (
          <div className="grid items-start gap-4 lg:grid-cols-[17rem_1fr] lg:gap-6">
            {/* A swipeable row on small screens, a sidebar on large ones */}
            <nav aria-label="Services" className="min-w-0 lg:card lg:sticky lg:top-6 lg:p-2">
              <ul className="scrollbar-hide -mx-1 flex gap-2 overflow-x-auto p-1 lg:mx-0 lg:max-h-[70vh] lg:flex-col lg:gap-1 lg:overflow-y-auto">
                {categories.map((category) => (
                  <li key={category.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedId(category.id)}
                      aria-current={category.id === active.id ? "true" : undefined}
                      className="chip lg:min-h-12 lg:w-full lg:rounded-xl lg:border-transparent lg:text-left lg:whitespace-normal lg:aria-[current]:bg-brand-soft lg:aria-[current]:text-brand"
                    >
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="card overflow-hidden md:grid md:grid-cols-2">
              <div className="aspect-[4/3] bg-brand-soft md:order-last md:aspect-auto md:min-h-80">
                {active.image && (
                  <img src={active.image} alt={active.name} className="h-full w-full object-cover" />
                )}
              </div>

              <div className="p-5 sm:p-8">
                <h2 className="text-2xl font-bold text-ink">{active.name}</h2>
                {active.subheading && (
                  <p className="mt-1 font-medium text-brand">{active.subheading}</p>
                )}
                <p className="mt-4 leading-relaxed text-pretty text-muted">
                  {active.description || `High quality ${active.name} products and services.`}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link href={`/productspage?category=${active.id}`} className="btn btn-primary">
                    View products
                  </Link>
                  <a
                    href={whatsappUrl(`Hello No Limit Brands, I'd like a quote for ${active.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Get a quote
                  </a>
                </div>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm text-muted">
                  {FEATURES.map(({ Icon, label }) => (
                    <li key={label} className="flex items-center gap-2">
                      <Icon size={16} className="text-brand" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        )}

        <QuoteBanner />
      </div>
    </main>
  );
}
