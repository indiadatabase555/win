// app/product/[slug]/loading.tsx
import { ProductDetailSkeleton } from "@/components/ui/Skeleton";

export default function ProductLoading() {
  return (
    <>
      {/* Breadcrumb placeholder */}
      <div className="container-site py-3">
        <div className="flex items-center gap-2">
          {[60, 80, 140].map((w) => (
            <div key={w} className="flex items-center gap-2">
              <div
                className="h-4 rounded-full bg-gray-200 animate-pulse"
                style={{ width: w }}
              />
              {w !== 140 && <span className="text-gray-200">›</span>}
            </div>
          ))}
        </div>
      </div>
      <ProductDetailSkeleton />
    </>
  );
}
