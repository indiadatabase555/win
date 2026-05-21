// app/product-category/[...cat]/loading.tsx
import { CategoryPageSkeleton } from "@/components/ui/Skeleton";
import { Skeleton } from "@/components/ui/Skeleton";

export default function CategoryLoading() {
  return (
    <>
      {/* Hero skeleton */}
      <div className="bg-hero py-10 sm:py-14">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-4">
            <Skeleton className="h-4 w-12 bg-white/20 rounded-full" />
            <span className="text-white/30">›</span>
            <Skeleton className="h-4 w-32 bg-white/20 rounded-full" />
          </div>
          <div className="flex items-start gap-4">
            <Skeleton className="w-12 h-12 bg-white/20 rounded-xl flex-shrink-0" />
            <div className="space-y-3 flex-1">
              <Skeleton className="h-8 w-64 bg-white/20" />
              <Skeleton className="h-4 w-full max-w-xl bg-white/10" />
              <Skeleton className="h-4 w-3/4 max-w-lg bg-white/10" />
            </div>
          </div>
        </div>
      </div>
      <CategoryPageSkeleton />
    </>
  );
}
