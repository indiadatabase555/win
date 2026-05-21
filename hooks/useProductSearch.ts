// hooks/useProductSearch.ts
import { useState, useCallback } from "react";
import { useDebounce } from "./useDebounce";
import { searchProducts } from "@/lib/products";
import type { Product } from "@/types";

export function useProductSearch(limit = 8) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 250);

  const results: Product[] =
    debouncedQuery.trim().length >= 2
      ? searchProducts(debouncedQuery).slice(0, limit)
      : [];

  const clear = useCallback(() => setQuery(""), []);

  return {
    query,
    setQuery,
    results,
    hasResults: results.length > 0,
    isSearching: query !== debouncedQuery,
    clear,
  };
}
