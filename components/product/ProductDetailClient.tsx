"use client";
// components/product/ProductDetailClient.tsx
import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShoppingCart, Zap, Share2, Heart, Check,
  Minus, Plus, ArrowRight, MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface Props { product: Product }

export default function ProductDetailClient({ product }: Props) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);

  // Ref on the primary ATC zone — when it leaves viewport, show sticky bar
  const atcRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver for sticky mobile bar
  useEffect(() => {
    const el = atcRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleAddToCart = useCallback(() => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }, [addItem, product, qty]);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, text: product.shortDescription, url });
      } catch {}
    } else {
      await navigator.clipboard.writeText(url);
      // Could toast here
    }
  }, [product]);

  return (
    <>
      {/* Quantity + Add to Cart */}
      <div ref={atcRef} className="flex items-center gap-3 mb-4">
        {/* Qty stepper */}
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-11 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
            aria-label="Decrease quantity"
            disabled={qty <= 1}
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="number"
            value={qty}
            min={1}
            max={99}
            onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value))))}
            className="w-12 h-12 text-center text-gray-900 font-semibold border-x border-gray-200 focus:outline-none bg-white tabular-nums"
            aria-label="Quantity"
          />
          <button
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            className="w-11 h-12 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
            aria-label="Increase quantity"
            disabled={qty >= 99}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Add to Cart */}
        <button
          id="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 font-bold py-3.5 px-5 rounded-xl transition-all duration-200 text-base",
            added
              ? "bg-green-500 text-white"
              : product.inStock
              ? "bg-brand-600 hover:bg-brand-700 active:scale-[0.98] text-white shadow-sm hover:shadow-md"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          )}
          aria-label={added ? "Added to cart" : "Add to cart"}
        >
          {added ? (
            <>
              <Check className="w-5 h-5" /> Added!
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </>
          )}
        </button>

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted((w) => !w)}
          className={cn(
            "w-12 h-12 flex items-center justify-center rounded-xl border transition-all duration-200",
            wishlisted
              ? "bg-red-50 border-red-200 text-red-500"
              : "bg-gray-50 border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400"
          )}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={cn("w-5 h-5", wishlisted && "fill-current")} />
        </button>
      </div>

      {/* Buy Now */}
      <Link
        href="/checkout"
        onClick={handleAddToCart}
        className="btn-accent w-full text-base py-4 mb-5"
      >
        <Zap className="w-5 h-5" />
        Buy Now — ₹{(product.price * qty).toLocaleString("en-IN")}
      </Link>

      {/* Share + WhatsApp */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={handleShare}
          className="btn-secondary flex-1 text-sm py-2.5"
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
        <a
          href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi, I need help with: ${product.name} - ${window !== undefined ? window.location.href : ""}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary flex-1 text-sm py-2.5 text-green-600 border-green-200 hover:bg-green-50"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      {/* Delivery guarantee strip */}
      <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex flex-wrap gap-4 text-sm">
        {[
          { icon: "⚡", text: "Instant Email Delivery (2–15 mins)" },
          { icon: "🛡️", text: "100% Genuine — Verified Key" },
          { icon: "🔄", text: "Free Replacement if Key Fails" },
        ].map(({ icon, text }) => (
          <span key={text} className="flex items-center gap-2 text-green-700 font-medium">
            <span aria-hidden="true">{icon}</span>
            {text}
          </span>
        ))}
      </div>

      {/* ── STICKY MOBILE ATC BAR ── */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-2xl",
          "lg:hidden px-4 py-3 transition-transform duration-300",
          stickyVisible ? "translate-y-0" : "translate-y-full"
        )}
        aria-label="Quick add to cart"
        aria-hidden={!stickyVisible}
      >
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 text-sm truncate">{product.shortName}</p>
            <p className="text-brand-700 font-bold text-base">
              ₹{product.price.toLocaleString("en-IN")}
              <span className="text-gray-400 text-xs font-normal line-through ml-2">
                ₹{product.mrp.toLocaleString("en-IN")}
              </span>
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            className={cn(
              "flex items-center gap-2 font-bold px-5 py-3 rounded-xl transition-all duration-200 text-sm flex-shrink-0",
              added
                ? "bg-green-500 text-white"
                : "bg-brand-600 hover:bg-brand-700 text-white"
            )}
          >
            {added ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            {added ? "Added!" : "Add to Cart"}
          </button>
          <Link
            href="/checkout"
            onClick={handleAddToCart}
            className="btn-accent text-sm px-4 py-3 flex-shrink-0"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </>
  );
}
