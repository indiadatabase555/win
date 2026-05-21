"use client";
// components/category/CategoryPageClient.tsx
import React, { useState, useMemo, useCallback } from "react";
import { SlidersHorizontal, X, ChevronDown, ChevronUp, Grid3X3, List } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";
import type { Product, CategoryMeta, FilterState, SortOption } from "@/types";

interface Props {
  products: Product[];
  meta: CategoryMeta;
  brands: string[];
  validities: string[];
  maxPrice: number;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default",    label: "Default Sorting" },
  { value: "price-asc",  label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "discount",   label: "Biggest Discount" },
  { value: "rating",     label: "Top Rated" },
  { value: "newest",     label: "Newest First" },
];

const DEFAULT_FILTERS: FilterState = {
  brands: [],
  validity: [],
  maxPrice: Infinity,
  inStockOnly: false,
  sortBy: "default",
};

export default function CategoryPageClient({
  products,
  meta,
  brands,
  validities,
  maxPrice: absoluteMax,
}: Props) {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    maxPrice: absoluteMax,
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [gridView, setGridView] = useState<"grid" | "list">("grid");
  const [expandedSections, setExpandedSections] = useState({
    brands: true,
    validity: true,
    price: true,
  });

  // ─── Derived filtered + sorted products ─────────────────────────────────
  const filtered = useMemo(() => {
    let result = [...products];

    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }
    if (filters.validity.length > 0) {
      result = result.filter((p) => filters.validity.includes(p.validity));
    }
    if (filters.maxPrice < absoluteMax) {
      result = result.filter((p) => p.price <= filters.maxPrice);
    }
    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        result.sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price));
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
    }
    return result;
  }, [products, filters, absoluteMax]);

  // ─── Filter handlers ─────────────────────────────────────────────────────
  const toggleBrand = useCallback((brand: string) => {
    setFilters((f) => ({
      ...f,
      brands: f.brands.includes(brand)
        ? f.brands.filter((b) => b !== brand)
        : [...f.brands, brand],
    }));
  }, []);

  const toggleValidity = useCallback((v: string) => {
    setFilters((f) => ({
      ...f,
      validity: f.validity.includes(v)
        ? f.validity.filter((x) => x !== v)
        : [...f.validity, v],
    }));
  }, []);

  const toggleSection = (key: keyof typeof expandedSections) => {
    setExpandedSections((s) => ({ ...s, [key]: !s[key] }));
  };

  const resetFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, maxPrice: absoluteMax });
  }, [absoluteMax]);

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.validity.length > 0 ||
    filters.maxPrice < absoluteMax ||
    filters.inStockOnly;

  const activeFilterCount =
    filters.brands.length +
    filters.validity.length +
    (filters.maxPrice < absoluteMax ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  // ─── Sidebar ─────────────────────────────────────────────────────────────
  const Sidebar = () => (
    <aside className="w-full" aria-label="Product filters">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-bold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-brand-600 font-semibold hover:text-brand-800 flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Reset ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Sub-category pills */}
      {meta.subCategories.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {meta.subCategories.map((sub) => (
              <button
                key={sub}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-brand-400 hover:text-brand-700 transition-all"
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Brand filter */}
      {brands.length > 0 && (
        <div className="mb-5 border-t border-gray-100 pt-5">
          <button
            className="flex items-center justify-between w-full mb-3"
            onClick={() => toggleSection("brands")}
            aria-expanded={expandedSections.brands}
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
              Brand
            </span>
            {expandedSections.brands
              ? <ChevronUp className="w-4 h-4 text-gray-400" />
              : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>
          {expandedSections.brands && (
            <div className="space-y-2.5">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-brand-700 transition-colors flex-1">
                    {brand}
                  </span>
                  <span className="text-xs text-gray-400">
                    ({products.filter((p) => p.brand === brand).length})
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Validity filter */}
      {validities.length > 0 && (
        <div className="mb-5 border-t border-gray-100 pt-5">
          <button
            className="flex items-center justify-between w-full mb-3"
            onClick={() => toggleSection("validity")}
            aria-expanded={expandedSections.validity}
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
              Validity Term
            </span>
            {expandedSections.validity
              ? <ChevronUp className="w-4 h-4 text-gray-400" />
              : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </button>
          {expandedSections.validity && (
            <div className="space-y-2.5">
              {validities.map((v) => (
                <label key={v} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={filters.validity.includes(v)}
                    onChange={() => toggleValidity(v)}
                    className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-brand-700 transition-colors flex-1">
                    {v}
                  </span>
                  <span className="text-xs text-gray-400">
                    ({products.filter((p) => p.validity === v).length})
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Price range */}
      <div className="mb-5 border-t border-gray-100 pt-5">
        <button
          className="flex items-center justify-between w-full mb-3"
          onClick={() => toggleSection("price")}
          aria-expanded={expandedSections.price}
        >
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
            Max Price
          </span>
          {expandedSections.price
            ? <ChevronUp className="w-4 h-4 text-gray-400" />
            : <ChevronDown className="w-4 h-4 text-gray-400" />}
        </button>
        {expandedSections.price && (
          <>
            <input
              type="range"
              min={0}
              max={absoluteMax}
              step={100}
              value={filters.maxPrice === Infinity ? absoluteMax : filters.maxPrice}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  maxPrice:
                    Number(e.target.value) >= absoluteMax
                      ? Infinity
                      : Number(e.target.value),
                }))
              }
              className="w-full accent-brand-600 cursor-pointer"
              aria-label="Maximum price filter"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>₹0</span>
              <span className="font-semibold text-gray-800">
                Up to ₹{(filters.maxPrice === Infinity ? absoluteMax : filters.maxPrice).toLocaleString("en-IN")}
              </span>
              <span>₹{absoluteMax.toLocaleString("en-IN")}+</span>
            </div>
          </>
        )}
      </div>

      {/* In Stock Only */}
      <div className="border-t border-gray-100 pt-5">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))
            }
            className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm font-semibold text-gray-700">In Stock Only</span>
        </label>
      </div>
    </aside>
  );

  return (
    <div className="container-site py-8">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden btn-secondary text-sm py-2.5 px-4"
            aria-label="Open filters"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-1 w-5 h-5 bg-brand-600 text-white text-xs rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Active filter chips */}
          <div className="flex flex-wrap gap-2">
            {filters.brands.map((b) => (
              <button
                key={b}
                onClick={() => toggleBrand(b)}
                className="flex items-center gap-1 text-xs bg-brand-100 text-brand-700 px-2.5 py-1 rounded-full font-semibold hover:bg-brand-200 transition-colors"
              >
                {b} <X className="w-3 h-3" />
              </button>
            ))}
            {filters.validity.map((v) => (
              <button
                key={v}
                onClick={() => toggleValidity(v)}
                className="flex items-center gap-1 text-xs bg-brand-100 text-brand-700 px-2.5 py-1 rounded-full font-semibold hover:bg-brand-200 transition-colors"
              >
                {v} <X className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Result count */}
          <p className="text-sm text-gray-500">
            Showing <strong className="text-gray-900">{filtered.length}</strong> of {products.length} products
          </p>

          {/* Sort */}
          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters((f) => ({ ...f, sortBy: e.target.value as SortOption }))
            }
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
            aria-label="Sort products"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Grid / List toggle */}
          <div className="hidden sm:flex items-center gap-1 border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setGridView("grid")}
              className={cn(
                "w-8 h-8 flex items-center justify-center transition-colors",
                gridView === "grid" ? "bg-brand-600 text-white" : "text-gray-400 hover:bg-gray-50"
              )}
              aria-label="Grid view"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridView("list")}
              className={cn(
                "w-8 h-8 flex items-center justify-center transition-colors",
                gridView === "list" ? "bg-brand-600 text-white" : "text-gray-400 hover:bg-gray-50"
              )}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-56 xl:w-64 flex-shrink-0 sticky top-20 self-start">
          <div className="card p-5">
            <Sidebar />
          </div>
        </div>

        {/* Product grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="font-semibold text-gray-700 text-lg mb-2">No products match your filters</p>
              <p className="text-gray-400 text-sm mb-5">Try adjusting or resetting the filters.</p>
              <button onClick={resetFilters} className="btn-primary">Reset Filters</button>
            </div>
          ) : (
            <div
              className={cn(
                gridView === "grid"
                  ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  : "flex flex-col gap-4"
              )}
            >
              {filtered.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={i < 3}
                  className={gridView === "list" ? "flex-row" : ""}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute top-0 left-0 h-full w-80 bg-white overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h2 className="font-display font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <Sidebar />
            </div>
            <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-primary w-full"
              >
                Show {filtered.length} Products
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
