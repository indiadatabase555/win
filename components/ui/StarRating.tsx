// components/ui/StarRating.tsx — Accessible star rating display
import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  rating: number;       // 0–5
  maxRating?: number;   // default 5
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  reviewCount?: number;
  className?: string;
}

const SIZE_MAP = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export default function StarRating({
  rating,
  maxRating = 5,
  size = "md",
  showValue = false,
  reviewCount,
  className,
}: Props) {
  const rounded = Math.round(rating * 2) / 2; // round to nearest 0.5

  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Rating: ${rating} out of ${maxRating} stars${reviewCount != null ? `, ${reviewCount} reviews` : ""}`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxRating }).map((_, i) => {
          const filled = i + 1 <= rounded;
          const halfFilled = !filled && i + 0.5 === rounded;

          return (
            <span key={i} className="relative inline-flex">
              {/* Background star (empty) */}
              <Star className={cn(SIZE_MAP[size], "fill-gray-200 text-gray-200")} aria-hidden="true" />
              {/* Filled overlay */}
              {(filled || halfFilled) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: halfFilled ? "50%" : "100%" }}
                >
                  <Star
                    className={cn(SIZE_MAP[size], "fill-yellow-400 text-yellow-400")}
                    aria-hidden="true"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>

      {showValue && (
        <span className={cn(
          "font-semibold text-gray-800",
          size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"
        )}>
          {rating.toFixed(1)}
        </span>
      )}

      {reviewCount != null && (
        <span className={cn(
          "text-gray-500",
          size === "sm" ? "text-xs" : "text-sm"
        )}>
          ({reviewCount.toLocaleString("en-IN")})
        </span>
      )}
    </div>
  );
}
