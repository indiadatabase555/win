"use client";
// components/product/ProductCard.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Star, Zap, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn, getDiscountPercent } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

const CAT_ICON: Record<string, string> = {
  windows: "🪟", office: "📄", antivirus: "🛡️",
  adobe: "🎨", autodesk: "📐", server: "🖥️", combo: "🎁", utility: "🔧",
};

const CAT_BG: Record<string, string> = {
  windows: "from-blue-50 to-indigo-100",
  office:  "from-orange-50 to-amber-100",
  antivirus: "from-red-50 to-rose-100",
  adobe:  "from-purple-50 to-violet-100",
  autodesk: "from-teal-50 to-cyan-100",
  server: "from-slate-50 to-gray-100",
  combo:  "from-yellow-50 to-amber-100",
  utility: "from-green-50 to-emerald-100",
};

export default function ProductCard({ product, className, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = React.useState(false);

  const discount = getDiscountPercent(product.price, product.mrp);
  const savings = product.mrp - product.price;

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article
      className={cn("product-card group", className)}
      itemScope
      itemType="https://schema.org/Product"
    >
      <meta itemProp="name" content={product.name} />
      <meta itemProp="sku" content={product.sku} />
      <meta itemProp="brand" content={product.brand} />

      <Link href={`/product/${product.slug}`} className="block">
        {/* Image / Icon area */}
        <div
          className={cn(
            "relative h-36 flex items-center justify-center",
            "bg-gradient-to-br",
            CAT_BG[product.category] ?? "from-brand-50 to-blue-50"
          )}
        >
          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
            {product.badge && (
              <span className="badge badge-primary text-xs">{product.badge}</span>
            )}
          </div>
          <span className="absolute top-2.5 right-2.5 badge badge-red">
            {discount}% OFF
          </span>

          {/* Icon */}
          <span
            className="text-5xl select-none group-hover:scale-110 transition-transform duration-300"
            aria-hidden="true"
          >
            {CAT_ICON[product.category] ?? "💾"}
          </span>
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col gap-2 flex-1">
          {/* Brand */}
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-wide">
            {product.brand}
          </p>

          {/* Name */}
          <h3
            className="font-display font-semibold text-sm text-gray-900 clamp-2 group-hover:text-brand-700 transition-colors leading-snug"
            itemProp="name"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div
            className="flex items-center gap-1.5"
            itemProp="aggregateRating"
            itemScope
            itemType="https://schema.org/AggregateRating"
          >
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    "w-3 h-3",
                    s <= Math.round(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-gray-200 text-gray-200"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              <meta itemProp="ratingValue" content={product.rating.toString()} />
              <meta itemProp="reviewCount" content={product.reviewCount.toString()} />
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          {/* Validity & devices */}
          <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-green-500" />
              {product.validity}
            </span>
            <span>·</span>
            <span>{product.devices === 1 ? "1 Device" : `${product.devices} Devices`}</span>
            <span>·</span>
            <span>{product.deliveryTime}</span>
          </div>

          {/* Price */}
          <div
            className="flex items-end gap-2 mt-1"
            itemProp="offers"
            itemScope
            itemType="https://schema.org/Offer"
          >
            <link itemProp="availability" href="https://schema.org/InStock" />
            <meta itemProp="priceCurrency" content="INR" />
            <meta itemProp="price" content={product.price.toString()} />

            <span className="font-display text-xl font-extrabold text-brand-700">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-gray-400 line-through mb-0.5">
              ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Savings */}
          <p className="text-xs text-green-600 font-semibold">
            You save ₹{savings.toLocaleString("en-IN")}
          </p>
        </div>
      </Link>

      {/* Add to cart */}
      <div className="px-4 pb-4 flex gap-2 mt-auto">
        <Link
          href={`/product/${product.slug}`}
          className="flex-1 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold py-2.5 rounded-xl text-center transition-colors"
        >
          Buy Now
        </Link>
        <button
          onClick={handleAddToCart}
          className={cn(
            "w-10 h-10 flex items-center justify-center rounded-xl border transition-all duration-200 flex-shrink-0",
            added
              ? "bg-green-500 border-green-500 text-white"
              : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-brand-50 hover:border-brand-300 hover:text-brand-700"
          )}
          aria-label={added ? "Added to cart" : "Add to cart"}
        >
          {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
        </button>
      </div>
    </article>
  );
}
