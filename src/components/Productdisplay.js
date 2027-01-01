"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductModal from "@/components/ProductModal";
import { formatKsh } from "@/lib/format";

const GRID = "grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4";

export default function Productdisplay({ categoryId, categoryName }) {
  const searchQuery = useSearchParams().get("q") || "";

  const [data, setData] = useState({ products: [], fields: [], options: [] });
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [added, setAdded] = useState("");

  useEffect(() => {
    async function getList(path) {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${path}`);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      const list = await response.json();
      return Array.isArray(list) ? list : [];
    }

    async function load() {
      try {
        const [products, fields, options] = await Promise.all(
          ["product", "productfield", "productfieldoption"].map(getList)
        );
        setData({ products, fields, options });
      } catch (error) {
        console.error("Failed to load product data:", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(""), 5000);
    return () => clearTimeout(timer);
  }, [added]);

  const query = searchQuery.trim().toLowerCase();
  const products = data.products.filter(
    (product) =>
      (!categoryId || String(product.category_id) === categoryId) &&
      (!query ||
        product.name?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query))
  );

  if (loading) {
    return (
      <div role="status" aria-label="Loading products" className={`${GRID} animate-pulse`}>
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-64 rounded-2xl bg-line sm:h-80" />
        ))}
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-4 text-lg font-bold text-ink sm:text-xl">
        {searchQuery
          ? `Results for "${searchQuery}"`
          : categoryName || "All products"}
        <span className="ml-2 text-sm font-normal text-muted">
          {products.length} {products.length === 1 ? "item" : "items"}
        </span>
      </h2>

      {products.length === 0 ? (
        <div className="card p-8 text-center text-muted">
          <p>
            {failed
              ? "We could not load the products. Please refresh the page and try again."
              : searchQuery
                ? `Nothing matches "${searchQuery}".`
                : "There are no products here yet."}
          </p>
          {!failed && (categoryId || searchQuery) && (
            <Link href="/productspage" className="btn btn-secondary mt-4">
              See all products
            </Link>
          )}
        </div>
      ) : (
        <ul className={GRID}>
          {products.map((product) => (
            <li key={product.id} className="card flex flex-col overflow-hidden transition hover:shadow-lg">
              <div className="aspect-square bg-brand-soft sm:aspect-[4/3]">
                {product.image && (
                  <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <h3 className="font-semibold break-words text-ink">{product.name}</h3>
                {product.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{product.description}</p>
                )}
                <div className="mt-auto pt-3">
                  <p className="mb-3 font-bold text-ink">{formatKsh(product.base_price)}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    aria-label={`View ${product.name}`}
                    className="btn btn-primary w-full"
                  >
                    View
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {selectedProduct && (
        <ProductModal
          key={selectedProduct.id}
          product={selectedProduct}
          fields={data.fields.filter((field) => Number(field.product_id) === Number(selectedProduct.id))}
          options={data.options}
          onClose={() => setSelectedProduct(null)}
          onAdded={setAdded}
        />
      )}

      <div role="status" className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md">
        {added && (
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-white shadow-xl">
            <span>{added} added to your cart.</span>
            <Link href="/cartpage" className="shrink-0 py-2 font-semibold underline">
              View cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
