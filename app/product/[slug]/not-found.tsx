// app/product/[slug]/not-found.tsx
import Link from "next/link";
import { SearchX } from "lucide-react";
import { PRODUCTS, CATEGORY_META } from "@/lib/products";

export default function ProductNotFound() {
  const popularProducts = PRODUCTS.filter((p) => p.badge).slice(0, 4);

  return (
    <div className="container-site py-20 text-center">
      <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <SearchX className="w-10 h-10 text-brand-400" />
      </div>
      <h1 className="font-display text-2xl font-extrabold text-brand-950 mb-3">
        Product Not Found
      </h1>
      <p className="text-gray-500 mb-10 max-w-md mx-auto">
        This product doesn&apos;t exist or may have been removed. Browse our categories to find what you&apos;re looking for.
      </p>

      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-10">
        {Object.entries(CATEGORY_META).slice(0, 4).map(([slug, meta]) => (
          <Link
            key={slug}
            href={`/product-category/${slug}`}
            className="card-hover p-4 text-center"
          >
            <span className="text-2xl block mb-1" aria-hidden="true">{meta.icon}</span>
            <span className="text-sm font-semibold text-gray-800">{meta.name}</span>
          </Link>
        ))}
      </div>

      {/* Popular products */}
      {popularProducts.length > 0 && (
        <div className="max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-5">
            Popular Products
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {popularProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="card-hover p-4 flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {product.category === "windows" ? "🪟" :
                   product.category === "office" ? "📄" :
                   product.category === "antivirus" ? "🛡️" : "💾"}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm clamp-1">{product.name}</p>
                  <p className="text-brand-600 font-bold text-sm">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4 justify-center mt-10">
        <Link href="/shop" className="btn-primary px-8 py-3">Browse All Products</Link>
        <Link href="/" className="btn-secondary px-8 py-3">Go to Homepage</Link>
      </div>
    </div>
  );
}
