"use client";
// app/order-confirmation/page.tsx
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Mail, BookOpen, Star, Copy, Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderData {
  id: string;
  email: string;
  name: string;
  total: number;
  items: Array<{ name: string; price: number; qty: number }>;
}

const ACTIVATION_LINKS = [
  { label: "Windows 10/11 Activation Guide", href: "/guides/windows-activation", icon: "🪟" },
  { label: "Office 2021/2024 Installation Guide", href: "/guides/office-installation", icon: "📄" },
  { label: "Office 365 Activation Guide", href: "/guides/office-365", icon: "☁️" },
  { label: "Antivirus Setup Guide", href: "/guides/antivirus-setup", icon: "🛡️" },
];

// Simple CSS-only confetti
function ConfettiPiece({ delay, x, color }: { delay: number; x: number; color: string }) {
  return (
    <div
      className="fixed pointer-events-none z-50 w-2.5 h-2.5 rounded-sm opacity-0"
      style={{
        left: `${x}%`,
        top: "-20px",
        backgroundColor: color,
        animation: `confettiFall ${2 + Math.random() * 2}s ease-in ${delay}s forwards`,
      }}
    />
  );
}

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") ?? "DW4U-DEMO-001";

  const [order, setOrder] = useState<OrderData | null>(null);
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingDone, setRatingDone] = useState(false);
  const hasLaunched = useRef(false);
  const [confetti, setConfetti] = useState<Array<{ id: number; delay: number; x: number; color: string }>>([]);

  useEffect(() => {
    // Load order from sessionStorage
    try {
      const raw = sessionStorage.getItem("last_order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {}

    // Launch confetti once
    if (!hasLaunched.current) {
      hasLaunched.current = true;
      const colors = ["#1a45ee", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#f97316"];
      setConfetti(
        Array.from({ length: 60 }, (_, i) => ({
          id: i,
          delay: Math.random() * 1.5,
          x: Math.random() * 100,
          color: colors[Math.floor(Math.random() * colors.length)],
        }))
      );
      setTimeout(() => setConfetti([]), 6000);
    }
  }, []);

  function handleCopyOrderId() {
    navigator.clipboard.writeText(orderId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleRate(stars: number) {
    setRating(stars);
    setTimeout(() => setRatingDone(true), 600);
  }

  const NEXT_STEPS = [
    { n: 1, icon: "📧", title: "Check your email", desc: "Your license key has been sent to your inbox. Check spam if not found within 5 minutes." },
    { n: 2, icon: "📖", title: "Follow the activation guide", desc: "Use the guide link in your email or visit our Activation Guides section below." },
    { n: 3, icon: "💻", title: "Activate your software", desc: "Enter the license key when prompted. Most activations complete in under 2 minutes." },
    { n: 4, icon: "✅", title: "You're all set!", desc: "Enjoy your software! Contact us anytime via email or WhatsApp if you need help." },
  ];

  return (
    <>
      {/* Confetti */}
      <style>{`
        @keyframes confettiFall {
          0%  { transform: translateY(0) rotate(0deg);   opacity: 1; }
          100%{ transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
      {confetti.map((c) => (
        <ConfettiPiece key={c.id} delay={c.delay} x={c.x} color={c.color} />
      ))}

      <div className="container-site max-w-3xl py-14 text-center">
        {/* Success icon */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>

        <h1 className="font-display text-4xl font-extrabold text-brand-950 mb-3 animate-fade-up">
          Order Confirmed! 🎉
        </h1>
        <p className="text-gray-500 text-lg mb-2">Thank you for your purchase.</p>

        {/* Order ID */}
        <div className="inline-flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2 mb-8">
          <span className="text-sm text-gray-500">Order ID:</span>
          <span className="font-mono font-bold text-gray-800">{orderId}</span>
          <button onClick={handleCopyOrderId} className="text-gray-400 hover:text-brand-600 transition-colors">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Key delivery notice */}
        <div className="card p-6 mb-6 bg-green-50 border-green-200 text-left">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              <Mail className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="font-semibold text-green-800 mb-1">Your License Key Is On Its Way!</h2>
              <p className="text-green-700 text-sm leading-relaxed">
                Your license key has been sent to{" "}
                <strong>{order?.email ?? "your email address"}</strong>.
                Please check your inbox (and spam/junk folder) within the next 5 minutes.
              </p>
              <p className="text-green-600 text-xs mt-1.5 font-medium">
                From: <span className="font-mono">noreply@digiworld4u.in</span>
              </p>
            </div>
          </div>
        </div>

        {/* Order details */}
        {order?.items && order.items.length > 0 && (
          <div className="card p-6 mb-6 text-left">
            <h2 className="font-display font-bold text-gray-900 mb-4">Order Details</h2>
            <div className="space-y-3 mb-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="w-8 h-8 bg-brand-50 rounded-lg flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <p className="font-bold text-brand-700 flex-shrink-0">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold">
              <span>Total Paid</span>
              <span className="text-brand-700">₹{order.total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        )}

        {/* Next steps */}
        <div className="card p-6 mb-6 text-left">
          <h2 className="font-display font-bold text-gray-900 mb-5">What Happens Next?</h2>
          <ol className="space-y-4">
            {NEXT_STEPS.map(({ n, icon, title, desc }) => (
              <li key={n} className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-600 text-white rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {n}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {icon} {title}
                  </p>
                  <p className="text-gray-500 text-xs leading-relaxed mt-0.5">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Activation guides */}
        <div className="card p-6 mb-6 text-left">
          <h2 className="font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-600" />
            Activation Guides
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {ACTIVATION_LINKS.map(({ label, href, icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-50 transition-colors border border-gray-100 hover:border-brand-200 text-sm"
              >
                <span className="text-xl">{icon}</span>
                <span className="text-gray-700 font-medium">{label}</span>
                <ArrowRight className="w-4 h-4 text-gray-400 ml-auto flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link href="/guides/windows-activation" className="btn-primary text-sm px-8 py-3">
            📖 View Activation Guide
          </Link>
          <Link href="/account" className="btn-secondary text-sm px-8 py-3">
            👤 View in My Account
          </Link>
          <Link href="/shop" className="btn-secondary text-sm px-8 py-3">
            🛒 Continue Shopping
          </Link>
        </div>

        {/* Rating */}
        <div className="card p-6 mb-8">
          {!ratingDone ? (
            <>
              <p className="font-semibold text-gray-900 mb-1">Enjoying your purchase?</p>
              <p className="text-gray-500 text-sm mb-4">Rate your experience to help other customers.</p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleRate(s)}
                    className="transition-all duration-200 hover:scale-125"
                    aria-label={`Rate ${s} stars`}
                  >
                    <Star
                      className={cn(
                        "w-8 h-8 transition-colors duration-200",
                        s <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200 hover:fill-yellow-200 hover:text-yellow-200"
                      )}
                    />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="py-2">
              <div className="text-4xl mb-2">⭐</div>
              <p className="font-semibold text-green-600">Thank you for your rating!</p>
              <p className="text-gray-500 text-sm mt-1">Your feedback helps thousands of customers.</p>
            </div>
          )}
        </div>

        {/* Support */}
        <div className="bg-brand-50 rounded-2xl p-6">
          <p className="text-sm text-gray-700">
            <strong>Need help with activation?</strong> Our support team is available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
            <a
              href="mailto:support@digiworld4u.in"
              className="btn-secondary text-sm py-2.5 px-5"
            >
              📧 support@digiworld4u.in
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm py-2.5 px-5 text-green-600 border-green-200 hover:bg-green-50"
            >
              💬 WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
