// app/shop/loading.tsx
import { ProductGridSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ShopLoading() {
  return (
    <>
      {/* Hero skeleton */}
      <div className="bg-hero py-10 sm:py-14">
        <div className="container-site">
          <Skeleton className="h-4 w-24 bg-white/20 rounded-full mb-4" />
          <Skeleton className="h-9 w-64 bg-white/20 mb-3" />
          <Skeleton className="h-4 w-80 bg-white/10 mb-6" />
          <Skeleton className="h-12 w-full max-w-xl bg-white/10 rounded-xl" />
        </div>
      </div>

      <div className="container-site py-8">
        {/* Category pills skeleton */}
        <div className="flex gap-2 overflow-hidden mb-6">
          {[80, 100, 110, 95, 120, 90, 130, 85].map((w, i) => (
          <div key={i} style={{ width: w }} className="flex-shrink-0">
            <Skeleton className="h-9 w-full rounded-full" />
          </div>
        ))}
        </div>

        {/* Toolbar skeleton */}
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-9 w-44 rounded-lg" />
        </div>

        <ProductGridSkeleton count={12} />
      </div>
    </>
  );
}
