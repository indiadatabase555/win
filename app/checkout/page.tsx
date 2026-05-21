"use client";
// app/checkout/page.tsx
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock, ChevronRight, CreditCard, Smartphone,
  Building2, Wallet, Check, AlertCircle, Zap,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn, generateOrderId } from "@/lib/utils";

type PayMethod = "upi" | "card" | "netbanking" | "wallet";

interface BillingForm {
  firstName: string;
  lastName: string;
  email: string;
  confirmEmail: string;
  phone: string;
  createAccount: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  confirmEmail?: string;
}

const PAY_METHODS = [
  { id: "upi" as PayMethod,        icon: Smartphone, label: "UPI / QR Code",      sub: "GPay, PhonePe, Paytm, BHIM" },
  { id: "card" as PayMethod,       icon: CreditCard,  label: "Credit / Debit Card", sub: "Visa · Mastercard · RuPay" },
  { id: "netbanking" as PayMethod, icon: Building2,   label: "Net Banking",          sub: "All major Indian banks" },
  { id: "wallet" as PayMethod,     icon: Wallet,      label: "DigiWorld4U Wallet",   sub: "Balance: ₹0.00" },
];

const CAT_ICON: Record<string, string> = {
  windows: "🪟", office: "📄", antivirus: "🛡️",
  adobe: "🎨", autodesk: "📐", server: "🖥️", combo: "🎁",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { state, subtotal, discount, total, clearCart } = useCart();

  const [billing, setBilling] = useState<BillingForm>({
    firstName: "", lastName: "", email: "", confirmEmail: "", phone: "", createAccount: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [payMethod, setPayMethod] = useState<PayMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [cardNum, setCardNum] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Redirect if cart is empty
  useEffect(() => {
    if (state.isHydrated && state.items.length === 0) {
      router.replace("/cart");
    }
  }, [state.isHydrated, state.items.length, router]);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!billing.firstName.trim()) e.firstName = "First name is required.";
    if (!billing.lastName.trim()) e.lastName = "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billing.email))
      e.email = "Please enter a valid email address.";
    if (billing.email !== billing.confirmEmail)
      e.confirmEmail = "Emails do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handlePlaceOrder() {
    if (!validate()) {
      document.getElementById("billing-section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setProcessing(true);

    // Simulate payment gateway redirect
    await new Promise((r) => setTimeout(r, 2000));

    const orderId = generateOrderId();
    // Store order info for confirmation page
    try {
      sessionStorage.setItem("last_order", JSON.stringify({
        id: orderId,
        email: billing.email,
        name: `${billing.firstName} ${billing.lastName}`,
        total,
        items: state.items.map((i) => ({
          name: i.product.name,
          price: i.product.price * i.quantity,
          qty: i.quantity,
        })),
      }));
    } catch {}

    clearCart();
    router.push(`/order-confirmation?id=${orderId}`);
  }

  function formatCard(val: string) {
    return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  }
  function formatExpiry(val: string) {
    const clean = val.replace(/\D/g, "").slice(0, 4);
    return clean.length >= 2 ? `${clean.slice(0, 2)} / ${clean.slice(2)}` : clean;
  }

  if (!state.isHydrated || state.items.length === 0) {
    return (
      <div className="container-site py-20 text-center">
        <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Secure header */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="container-site flex items-center justify-between">
          <Link href="/" className="font-display font-extrabold text-brand-950 text-xl">
            DigiWorld<span className="text-brand-600">4U</span>
          </Link>
          {/* Steps */}
          <div className="hidden sm:flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-gray-400">
              <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center font-bold">✓</span>
              Cart
            </span>
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="flex items-center gap-1.5 text-brand-700 font-semibold">
              <span className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold">2</span>
              Checkout
            </span>
            <ChevronRight className="w-3 h-3 text-gray-300" />
            <span className="flex items-center gap-1.5 text-gray-300">
              <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center font-bold">3</span>
              Confirm
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-green-600 font-semibold">
            <Lock className="w-3.5 h-3.5" />
            SSL Secured
          </div>
        </div>
      </div>

      <div className="container-site py-10">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950 mb-8">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: forms */}
          <div className="lg:col-span-2 space-y-6">

            {/* Billing info */}
            <div className="card p-6" id="billing-section">
              <h2 className="font-display font-bold text-lg text-brand-950 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Contact Information
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* First name */}
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={billing.firstName}
                    onChange={(e) => setBilling((b) => ({ ...b, firstName: e.target.value }))}
                    placeholder="Rajesh"
                    className={cn("input", errors.firstName && "border-red-400 ring-1 ring-red-400")}
                    autoComplete="given-name"
                  />
                  {errors.firstName && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.firstName}
                    </p>
                  )}
                </div>

                {/* Last name */}
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={billing.lastName}
                    onChange={(e) => setBilling((b) => ({ ...b, lastName: e.target.value }))}
                    placeholder="Kumar"
                    className={cn("input", errors.lastName && "border-red-400 ring-1 ring-red-400")}
                    autoComplete="family-name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={billing.email}
                    onChange={(e) => setBilling((b) => ({ ...b, email: e.target.value }))}
                    placeholder="your@email.com"
                    className={cn("input", errors.email && "border-red-400 ring-1 ring-red-400")}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-brand-500" />
                    Your license key will be sent to this email.
                  </p>
                </div>

                {/* Confirm email */}
                <div>
                  <label htmlFor="confirmEmail" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Confirm Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="confirmEmail"
                    type="email"
                    value={billing.confirmEmail}
                    onChange={(e) => setBilling((b) => ({ ...b, confirmEmail: e.target.value }))}
                    placeholder="your@email.com"
                    className={cn("input", errors.confirmEmail && "border-red-400 ring-1 ring-red-400")}
                    autoComplete="email"
                  />
                  {errors.confirmEmail && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.confirmEmail}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="sm:col-span-2">
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Phone Number <span className="text-gray-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={billing.phone}
                    onChange={(e) => setBilling((b) => ({ ...b, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="input"
                    autoComplete="tel"
                  />
                </div>
              </div>

              {/* Create account */}
              <label className="flex items-start gap-3 mt-5 bg-brand-50 rounded-xl p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={billing.createAccount}
                  onChange={(e) => setBilling((b) => ({ ...b, createAccount: e.target.checked }))}
                  className="w-4 h-4 mt-0.5 rounded border-gray-300 text-brand-600"
                />
                <span className="text-sm text-gray-700">
                  <strong>Create a free account</strong> — save orders and re-download license keys anytime.
                </span>
              </label>
            </div>

            {/* Payment method */}
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-brand-950 mb-5 flex items-center gap-2">
                <span className="w-7 h-7 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Payment Method
              </h2>

              <div className="space-y-3">
                {PAY_METHODS.map(({ id, icon: Icon, label, sub }) => (
                  <label
                    key={id}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200",
                      payMethod === id
                        ? "border-brand-500 bg-brand-50"
                        : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <input
                      type="radio"
                      name="payMethod"
                      value={id}
                      checked={payMethod === id}
                      onChange={() => setPayMethod(id)}
                      className="w-4 h-4 accent-brand-600"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{label}</p>
                      <p className="text-xs text-gray-500">{sub}</p>
                    </div>
                    <Icon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  </label>
                ))}
              </div>

              {/* UPI input */}
              {payMethod === "upi" && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    UPI ID <span className="text-gray-400 font-normal">(or scan QR at next step)</span>
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="input"
                  />
                </div>
              )}

              {/* Card inputs */}
              {payMethod === "card" && (
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Card Number</label>
                    <input
                      type="text"
                      value={cardNum}
                      onChange={(e) => setCardNum(formatCard(e.target.value))}
                      placeholder="1234  5678  9012  3456"
                      maxLength={19}
                      className="input font-mono tracking-widest"
                      autoComplete="cc-number"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expiry</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                        placeholder="MM / YY"
                        maxLength={7}
                        className="input font-mono"
                        autoComplete="cc-exp"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">CVV</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        placeholder="•••"
                        maxLength={4}
                        className="input font-mono"
                        autoComplete="cc-csc"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Name on Card</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      placeholder="RAJESH KUMAR"
                      className="input uppercase tracking-wider"
                      autoComplete="cc-name"
                    />
                  </div>
                </div>
              )}

              <p className="text-xs text-gray-400 mt-4 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-green-500" />
                Payments processed via Razorpay (PCI-DSS Level 1). We never store card details.
              </p>
            </div>
          </div>

          {/* Right: order summary */}
          <div className="space-y-4">
            <div className="card p-6 sticky top-20">
              <h2 className="font-display font-bold text-gray-900 mb-5">Order Summary</h2>

              {/* Items */}
              <div className="space-y-3 mb-5 max-h-52 overflow-y-auto pr-1">
                {state.items.map((item) => (
                  <div key={item.product.id} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                      {CAT_ICON[item.product.category] ?? "💾"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 clamp-2 leading-snug">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-sm text-brand-700 flex-shrink-0">
                      ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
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
                  <span className="text-green-600 font-semibold">Free</span>
                </div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-brand-700 text-xl font-extrabold">
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Place order */}
              <button
                onClick={handlePlaceOrder}
                disabled={processing}
                className={cn(
                  "btn-primary w-full text-base py-4 mt-5",
                  processing && "opacity-80 cursor-wait"
                )}
              >
                {processing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Place Order — ₹{total.toLocaleString("en-IN")}
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                By placing an order, you agree to our{" "}
                <Link href="/terms" className="underline hover:text-brand-600">Terms & Conditions</Link>
              </p>

              {/* Trust */}
              <div className="grid grid-cols-3 gap-2 mt-5 text-center text-xs text-gray-400">
                <div><p className="text-base">🔒</p><p>SSL Secure</p></div>
                <div><p className="text-base">⚡</p><p>Instant Key</p></div>
                <div><p className="text-base">🛡️</p><p>Genuine</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
