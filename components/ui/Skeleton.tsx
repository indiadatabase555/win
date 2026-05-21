// components/ui/Skeleton.tsx — Reusable skeleton loading states
import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:400px_100%]",
        className
      )}
      aria-hidden="true"
    />
  );
}

// Product card skeleton
export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden" aria-label="Loading product…">
      {/* Image area */}
      <Skeleton className="h-36 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-3 w-16 rounded-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-3 w-3 rounded-sm" />
          ))}
          <Skeleton className="h-3 w-12 ml-1 rounded-full" />
        </div>
        <div className="flex items-end gap-2 pt-1">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-4 w-14" />
        </div>
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-10 flex-1 rounded-xl" />
          <Skeleton className="h-10 w-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// Product grid skeleton
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {[...Array(count)].map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

// Product detail skeleton
export function ProductDetailSkeleton() {
  return (
    <div className="container-site py-10">
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left */}
        <div>
          <Skeleton className="aspect-square w-full max-w-lg mx-auto rounded-2xl" />
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
          </div>
        </div>
        {/* Right */}
        <div className="space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-2/3" />
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-4 w-4 rounded-sm" />)}
            <Skeleton className="h-4 w-24 ml-2 rounded-full" />
          </div>
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
          <div className="flex gap-3">
            <Skeleton className="h-12 w-28 rounded-xl" />
            <Skeleton className="h-12 flex-1 rounded-xl" />
            <Skeleton className="h-12 flex-1 rounded-xl" />
            <Skeleton className="h-12 w-12 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Category page skeleton
export function CategoryPageSkeleton() {
  return (
    <div className="container-site py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <div className="hidden lg:block w-56 space-y-4">
          <Skeleton className="h-8 w-24 rounded-full" />
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-5 w-full rounded" />
          ))}
          <Skeleton className="h-px w-full" />
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-5 w-3/4 rounded" />
          ))}
        </div>
        {/* Grid */}
        <div className="flex-1">
          <ProductGridSkeleton count={6} />
        </div>
      </div>
    </div>
  );
}

// Order list item skeleton
export function OrderItemSkeleton() {
  return (
    <div className="border border-gray-100 rounded-2xl p-5 space-y-3">
      <div className="flex justify-between">
        <div className="space-y-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-3 w-32 rounded-full" />
        </div>
        <div className="flex gap-2 items-start">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-16" />
        </div>
      </div>
      <Skeleton className="h-14 w-full rounded-xl" />
    </div>
  );
}
