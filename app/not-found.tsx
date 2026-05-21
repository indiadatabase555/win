// app/not-found.tsx
import Link from "next/link";
import { CATEGORY_META } from "@/lib/products";

export default function NotFound() {
  return (
    <div className="container-site max-w-2xl py-20 text-center">
      <div className="text-8xl mb-6 select-none">🔍</div>
      <h1 className="font-display text-5xl font-extrabold text-brand-950 mb-3">404</h1>
      <h2 className="font-display text-2xl font-bold text-gray-700 mb-4">Page Not Found</h2>
      <p className="text-gray-500 mb-10 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s find what you need.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10 max-w-md mx-auto">
        <Link href="/" className="card-hover p-4 text-center">
          <span className="text-2xl block mb-1">🏠</span>
          <span className="text-sm font-semibold text-gray-800">Home</span>
        </Link>
        <Link href="/shop" className="card-hover p-4 text-center">
          <span className="text-2xl block mb-1">🛒</span>
          <span className="text-sm font-semibold text-gray-800">All Products</span>
        </Link>
        {Object.entries(CATEGORY_META).slice(0, 4).map(([slug, meta]) => (
          <Link key={slug} href={`/product-category/${slug}`} className="card-hover p-4 text-center">
            <span className="text-2xl block mb-1">{meta.icon}</span>
            <span className="text-sm font-semibold text-gray-800">{meta.name}</span>
          </Link>
        ))}
      </div>

      <Link href="/shop" className="btn-primary text-base px-10 py-4">
        Browse All Products
      </Link>
    </div>
  );
}
