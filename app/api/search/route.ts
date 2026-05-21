// app/api/search/route.ts — Product search API
import { NextRequest, NextResponse } from "next/server";
import { searchProducts } from "@/lib/products";
import type { ApiResponse, SearchResult } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "10"), 50);

  if (!query || query.length < 2) {
    return NextResponse.json<ApiResponse<SearchResult>>(
      { success: false, error: "Query must be at least 2 characters", data: { products: [], total: 0, query } },
      { status: 400 }
    );
  }

  const products = searchProducts(query).slice(0, limit);

  return NextResponse.json<ApiResponse<SearchResult>>(
    { success: true, data: { products, total: products.length, query } },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } }
  );
}
