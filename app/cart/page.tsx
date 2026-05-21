"use client";
// app/cart/page.tsx
import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  ShoppingCart, Trash2, Plus, Minus, Tag, ArrowRight,
  Package, Shield, Zap, RefreshCw, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const UPSELL_IDS = ["win11pro", "office2024pp", "combo11off2024", "kts1y"];

const CAT_ICON: Record<string, string> = {
  windows: "🪟", office: "📄", antivirus: "🛡️",
  adobe: "🎨", autodesk: "📐", server: "🖥️", combo: "🎁",
};

export default function CartPage() {
  const {
    state, removeItem, updateQuantity,
    applyCoupon, removeCoupon,
    subtotal, discount, total, itemCount,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    const ok = applyCoupon(couponInput);
    setCouponMsg(
      ok
        ? { type: "ok", text: `✅ ${state.coupon?.label ?? "Coupon applied!"}` }
        : { type: "err", text: "❌ Invalid code. Try WIN20, OFFICE15, or SAVE10." }
    );
  }

  if (!state.isHydrated) {
    return (
      <div className="container-site py-20 text-center">
        <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <div className="container-site py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-brand-950 mb-1">
          Shopping Cart
        </h1>
        <p className="text-gray-500 text-sm">
          {itemCount === 0
            ? "Your cart is empty"
            : `${itemCount} ${itemCount === 1 ? "item" : "items"} in your cart`}
        </p>
      </div>

      {/* Checkout steps */}
      <div className="flex items-center gap-0 mb-10 max-w-md">
        {[
          { n: 1, label: "Cart", active: true },
          { n: 2, label: "Checkout", active: false },
          { n: 3, label: "Confirm", active: false },
        ].map(({ n, label, active }, i) => (
          <React.Fragment key={n}>
            <div className={cn("flex items-center gap-2", !active && "opacity-40")}>
              <div className={cn(
                "w-8 h-8 rounded-full text-sm font-bold flex items-center justify-center",
                active ? "bg-brand-600 text-white" : "bg-gray-200 text-gray-500"
              )}>
                {n}
              </div>
              <span className={cn("text-sm", active ? "font-semibold text-brand-700" : "text-gray-400")}>
                {label}
              </span>
            </div>
            {i < 2 && <div className="flex-1 h-0.5 bg-gray-200 mx-3 max-w-[60px]" />}
          </React.Fragment>
        ))}
      </div>

      {state.items.length === 0 ? (
        /* Empty state */
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-12 h-12 text-brand-300" />
          </div>
          <h2 className="font-display font-bold text-2xl text-gray-800 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">
            Browse our genuine software licenses and add them to your cart.
          </p>
          <Link href="/shop" className="btn-primary text-base px-10 py-4">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div key={item.product.id} className="card p-5 flex gap-4">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-brand-50 to-blue-50 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 border border-gray-100">
                  {CAT_ICON[item.product.category] ?? "💾"}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <Link
                      href={`/product/${item.product.slug}`}
                      className="text-sm font-semibold text-gray-900 clamp-2 hover:text-brand-700 transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 mb-3">
                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">{item.product.brand}</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">{item.product.validity}</span>
                    <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                      <Zap className="w-3 h-3" /> {item.product.deliveryTime}
                    </span>
                  </div>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    {/* Qty stepper */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-bold text-brand-700 text-base">
                        ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-gray-400">
                          ₹{item.product.price.toLocaleString("en-IN")} each
                        </p>
                      )}
                      <p className="text-xs text-gray-400 line-through">
                        ₹{(item.product.mrp * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue shopping */}
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm text-brand-600 font-semibold hover:text-brand-800 transition-colors mt-2"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order summary */}
          <div className="space-y-4">
            <div className="card p-6">
              <h2 className="font-display font-bold text-gray-900 mb-5">Order Summary</h2>

              {/* Coupon */}
              {!state.coupon ? (
                <div className="mb-5">
                  <label htmlFor="coupon-input" className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                    Coupon Code
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        id="coupon-input"
                        type="text"
                        value={couponInput}
                        onChange={(e) => { setCouponInput(e.target.value.toUpperCase()); setCouponMsg(null); }}
                        onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                        placeholder="e.g. WIN20"
                        className="input pl-9 py-2.5 text-sm"
                      />
                    </div>
                    <button onClick={handleApplyCoupon} className="btn-secondary text-sm px-4 py-2.5">
                      Apply
                    </button>
                  </div>
                  {couponMsg && (
                    <p className={cn(
                      "text-xs mt-1.5 font-medium",
                      couponMsg.type === "ok" ? "text-green-600" : "text-red-500"
                    )}>
                      {couponMsg.text}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-1">Try: WIN20, OFFICE15, SAVE10</p>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-5">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-700">{state.coupon.code}</span>
                    <span className="text-xs text-green-600">({state.coupon.label})</span>
                  </div>
                  <button onClick={removeCoupon} className="text-xs text-red-500 hover:text-red-700 font-medium">
                    Remove
                  </button>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-semibold text-gray-900">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span className="font-semibold">-₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="text-green-600 font-semibold">Free (Digital)</span>
                </div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200 text-gray-900">
                  <span>Total</span>
                  <span className="text-brand-700 text-xl font-extrabold">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* CTA */}
              <Link href="/checkout" className="btn-primary w-full text-base py-4 mt-5">
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>

              <p className="text-center text-xs text-gray-400 mt-3">
                🔒 SSL Secured · ⚡ Instant Delivery · 🛡️ Genuine Keys
              </p>
            </div>

            {/* Payment methods */}
            <div className="card p-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                Accepted Payments
              </p>
              <div className="flex flex-wrap gap-2">
                {["UPI", "Visa", "Mastercard", "RuPay", "Net Banking", "Wallets"].map((pm) => (
                  <span key={pm} className="text-xs bg-gray-100 text-gray-600 font-semibold px-2.5 py-1 rounded-lg">
                    {pm}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust */}
            <div className="card p-5 bg-brand-50 border-brand-100 space-y-3">
              {[
                { icon: Shield, text: "100% Genuine Keys" },
                { icon: Zap, text: "Email delivery in 2–15 mins" },
                { icon: RefreshCw, text: "Free replacement if key fails" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-brand-800">
                  <Icon className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
