"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";

export default function SearchBar() {
  const query = useSearchParams().get("q") || "";
  // Remount when the URL changes so the box always matches it.
  return <SearchForm key={query} initial={query} />;
}

function SearchForm({ initial }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(initial);

  function handleSubmit(event) {
    event.preventDefault();
    const term = searchTerm.trim();
    router.push(term ? `/productspage?q=${encodeURIComponent(term)}` : "/productspage");
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative w-full">
      <input
        type="search"
        aria-label="Search products"
        placeholder="Search products"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="field pr-12"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-r-xl text-muted hover:text-brand"
      >
        <SearchIcon size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
