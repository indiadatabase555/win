"use client";
// components/layout/CartDrawer.tsx
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ShoppingCart, Trash2, Plus, Minus, Tag, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn, formatPrice, getDiscountPercent } from "@/lib/utils";

export default function CartDrawer() {
  const {
    state,
    closeCart,
    removeItem,
    updateQuantity,
    applyCoupon,
    removeCoupon,
    subtotal,
    discount,
    total,
    itemCount,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);
  const [couponInput, setCouponInput] = React.useState("");
  const [couponError, setCouponError] = React.useState("");
  const [couponSuccess, setCouponSuccess] = React.useState("");

  // Trap focus when open
  useEffect(() => {
    if (state.isOpen) {
      drawerRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [state.isOpen]);

  // Escape key to close
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.key === "Escape" && state.isOpen) closeCart();
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [state.isOpen, closeCart]);

  function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponSuccess(`Coupon applied! You save ${Math.round((discount || 0))}₹`);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try WIN20, OFFICE15, or SAVE10.");
      setCouponSuccess("");
    }
  }

  const CAT_ICON: Record<string, string> = {
    windows: "🪟", office: "📄", antivirus: "🛡️",
    adobe: "🎨", autodesk: "📐", server: "🖥️", combo: "🎁", utility: "🔧",
  };

  return (
    <>
      {/* Overlay */}
      {state.isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          onClick={closeCart}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        tabIndex={-1}
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl",
          "transform transition-transform duration-300 ease-in-out",
          state.isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-brand-600" />
            <h2 className="font-display font-bold text-lg text-gray-900">
              Cart
              {itemCount > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-500">
                  ({itemCount} {itemCount === 1 ? "item" : "items"})
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items or empty state */}
        <div className="flex-1 overflow-y-auto">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center">
                <Package className="w-10 h-10 text-brand-300" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-lg">Your cart is empty</p>
                <p className="text-gray-500 text-sm mt-1">
                  Browse our genuine software licenses and add them to cart.
                </p>
              </div>
              <button
                onClick={closeCart}
                className="btn-primary text-sm"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {state.items.map((item) => {
                const disc = getDiscountPercent(item.product.price, item.product.mrp);
                return (
                  <div key={item.product.id} className="p-4 flex gap-3">
                    {/* Product icon / image */}
                    <div className="w-14 h-14 bg-gradient-to-br from-brand-50 to-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 border border-gray-100">
                      {CAT_ICON[item.product.category] ?? "💾"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="text-sm font-semibold text-gray-900 clamp-2 hover:text-brand-700 transition-colors"
                          onClick={closeCart}
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                          {item.product.validity}
                        </span>
                        <span className="text-xs text-gray-400">
                          {item.product.devices === 1 ? "1 Device" : `${item.product.devices} Devices`}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Qty stepper */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="font-bold text-brand-700 text-sm">
                            ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-xs text-gray-400">
                              ₹{item.product.price.toLocaleString("en-IN")} each
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer with totals */}
        {state.items.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50 p-4 space-y-3">
            {/* Coupon */}
            {!state.coupon ? (
              <div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                      placeholder="Coupon code (e.g. WIN20)"
                      className="input pl-9 text-xs py-2.5"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="btn-secondary text-xs px-3 py-2.5"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-xs text-red-500 mt-1">{couponError}</p>
                )}
                {couponSuccess && (
                  <p className="text-xs text-green-600 font-semibold mt-1">✅ {couponSuccess}</p>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-semibold text-green-700">
                    {state.coupon.code} applied
                  </span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-red-500 hover:text-red-700 font-medium"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({state.coupon?.code})</span>
                  <span className="font-semibold">-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600 font-semibold">Free (Digital)</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-base pt-1.5 border-t border-gray-200">
                <span>Total</span>
                <span className="text-brand-700">₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="btn-primary w-full text-base py-3.5"
            >
              Checkout Securely
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="btn-secondary w-full text-sm py-2.5"
            >
              View Full Cart
            </Link>

            {/* Trust */}
            <div className="flex items-center justify-center gap-4 text-xs text-gray-400 pt-1">
              <span>🔒 SSL Secure</span>
              <span>⚡ Instant Key</span>
              <span>🛡️ Genuine</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
