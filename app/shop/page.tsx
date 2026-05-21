"use client";
// app/shop/page.tsx — All products shop page with search + filters
import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { PRODUCTS, CATEGORY_META } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { SortOption } from "@/types";

const PAGE_SIZE = 16;

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default",    label: "Default Sorting" },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "discount",   label: "Biggest Discount" },
  { value: "rating",     label: "Top Rated" },
];

export default function ShopPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let res = [...PRODUCTS];

    // Search
    if (query.trim().length >= 2) {
      const q = query.toLowerCase();
      res = res.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    // Category
    if (activeCategory !== "all") {
      res = res.filter((p) => p.category === activeCategory);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":  res.sort((a, b) => a.price - b.price); break;
      case "price-desc": res.sort((a, b) => b.price - a.price); break;
      case "discount":   res.sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price)); break;
      case "rating":     res.sort((a, b) => b.rating - a.rating); break;
    }

    return res;
  }, [query, activeCategory, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat);
    setPage(1);
  }

  function handleSearch(val: string) {
    setQuery(val);
    setPage(1);
  }

  return (
    <div>
      {/* Shop hero */}
      <section className="bg-hero py-10 sm:py-14">
        <div className="container-site">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm text-blue-200">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">All Products</li>
            </ol>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
            All Software Licenses
          </h1>
          <p className="text-blue-200 max-w-xl">
            {PRODUCTS.length}+ genuine license keys for Windows, Office, Antivirus, Adobe, Autodesk & more.
          </p>

          {/* Search bar */}
          <div className="relative mt-6 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search Windows 11, Office 2024, Kaspersky…"
              className="w-full pl-12 pr-12 py-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-blue-200"
              aria-label="Search all products"
            />
            {query && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="container-site py-8">
        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
          <button
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-all",
              activeCategory === "all"
                ? "bg-brand-600 text-white border-brand-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-brand-300 hover:text-brand-700"
            )}
          >
            All ({PRODUCTS.length})
          </button>
          {Object.entries(CATEGORY_META).map(([slug, meta]) => {
            const count = PRODUCTS.filter((p) => p.category === slug).length;
            return (
              <button
                key={slug}
                onClick={() => handleCategoryChange(slug)}
                className={cn(
                  "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all",
                  activeCategory === slug
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-brand-300 hover:text-brand-700"
                )}
              >
                {meta.icon} {meta.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <p className="text-sm text-gray-500">
            {query ? (
              <>
                <strong className="text-gray-900">{filtered.length}</strong> results for &quot;{query}&quot;
              </>
            ) : (
              <>Showing <strong className="text-gray-900">{filtered.length}</strong> products</>
            )}
          </p>
          <select
            value={sortBy}
            onChange={(e) => { setSortBy(e.target.value as SortOption); setPage(1); }}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Products */}
        {paginated.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <p className="font-semibold text-gray-700 text-lg mb-2">No products found</p>
            <p className="text-gray-400 text-sm mb-6">
              Try a different search term or browse by category above.
            </p>
            <button onClick={() => { setQuery(""); setActiveCategory("all"); setPage(1); }} className="btn-primary">
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {paginated.map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 4} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary text-sm px-4 py-2 disabled:opacity-40"
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              if (p === 1 || p === totalPages || Math.abs(p - page) <= 2) {
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={cn(
                      "w-9 h-9 rounded-lg text-sm font-semibold transition-all",
                      p === page
                        ? "bg-brand-600 text-white"
                        : "bg-white border border-gray-200 text-gray-600 hover:border-brand-300"
                    )}
                  >
                    {p}
                  </button>
                );
              }
              if (Math.abs(p - page) === 3) {
                return <span key={p} className="text-gray-400 px-1">…</span>;
              }
              return null;
            })}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-secondary text-sm px-4 py-2 disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
