// app/product-category/[...cat]/not-found.tsx
import Link from "next/link";
import { FolderX } from "lucide-react";
import { CATEGORY_META } from "@/lib/products";

export default function CategoryNotFound() {
  return (
    <div className="container-site py-20 text-center">
      <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
        <FolderX className="w-10 h-10 text-brand-400" />
      </div>
      <h1 className="font-display text-2xl font-extrabold text-brand-950 mb-3">
        Category Not Found
      </h1>
      <p className="text-gray-500 mb-10 max-w-md mx-auto">
        This category doesn&apos;t exist. Browse our available software categories below.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-3xl mx-auto mb-10">
        {Object.entries(CATEGORY_META).map(([slug, meta]) => (
          <Link
            key={slug}
            href={`/product-category/${slug}`}
            className="card-hover p-5 flex flex-col items-center text-center"
          >
            <span className="text-3xl mb-2" aria-hidden="true">{meta.icon}</span>
            <p className="font-semibold text-gray-900 text-sm">{meta.name}</p>
            <p className="text-gray-400 text-xs mt-1 clamp-1">{meta.description}</p>
          </Link>
        ))}
      </div>

      <Link href="/shop" className="btn-primary px-8 py-3">Browse All Products</Link>
    </div>
  );
}
