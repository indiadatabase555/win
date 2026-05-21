"use client";
// components/layout/Header.tsx
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  ChevronDown,
  Shield,
  Monitor,
  FileText,
  Package,
  Server,
  Layers,
  Wrench,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/products";
import { searchProducts } from "@/lib/products";
import type { Product } from "@/types";

const NAV_LINKS = [
  {
    label: "Windows",
    href: "/product-category/windows",
    icon: Monitor,
    color: "text-blue-600",
  },
  {
    label: "MS Office",
    href: "/product-category/office",
    icon: FileText,
    color: "text-orange-500",
  },
  {
    label: "Antivirus",
    href: "/product-category/antivirus",
    icon: Shield,
    color: "text-red-500",
  },
  {
    label: "Adobe",
    href: "/product-category/adobe",
    icon: Package,
    color: "text-purple-600",
  },
  {
    label: "Autodesk",
    href: "/product-category/autodesk",
    icon: Layers,
    color: "text-teal-600",
  },
  {
    label: "Server",
    href: "/product-category/server",
    icon: Server,
    color: "text-slate-600",
  },
  {
    label: "Combos",
    href: "/product-category/combo",
    icon: Wrench,
    color: "text-yellow-600",
  },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [showResults, setShowResults] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sticky header shadow
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
    setShowResults(false);
  }, [pathname]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Live search
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }
    const found = searchProducts(query).slice(0, 6);
    setResults(found);
    setShowResults(true);
  }, [query]);

  // Click outside search
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setShowResults(false);
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        isScrolled ? "shadow-md" : "border-b border-gray-100"
      )}
    >
      <div className="container-site">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 flex-shrink-0"
            aria-label={`${SITE_CONFIG.name} – Home`}
          >
            <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center shadow-sm">
              <span className="text-white font-display font-bold text-base leading-none">D</span>
            </div>
            <span className="font-display font-extrabold text-xl text-brand-950 hidden sm:inline">
              DigiWorld<span className="text-brand-600">4U</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname.startsWith(link.href)
                    ? "bg-brand-50 text-brand-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <link.icon className={cn("w-4 h-4", link.color)} aria-hidden="true" />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search – desktop */}
            <div ref={searchRef} className="relative hidden md:block">
              <button
                onClick={() => {
                  setSearchOpen((o) => !o);
                  setTimeout(() => searchInputRef.current?.focus(), 50);
                }}
                className="flex items-center gap-2 text-sm text-gray-400 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl px-3 py-2 transition-colors min-w-[180px]"
                aria-label="Search products"
              >
                <Search className="w-4 h-4" />
                <span className="hidden md:inline text-gray-400">Search…</span>
              </button>

              {searchOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lifted border border-gray-100 z-50 min-w-[320px]">
                  <form onSubmit={handleSearchSubmit} className="p-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        ref={searchInputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Windows 11, Office 2024, Kaspersky…"
                        className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        autoComplete="off"
                      />
                    </div>
                  </form>
                  {showResults && results.length > 0 && (
                    <div className="border-t border-gray-100 max-h-64 overflow-y-auto">
                      {results.map((product) => (
                        <Link
                          key={product.id}
                          href={`/product/${product.slug}`}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-brand-50 transition-colors"
                          onClick={() => { setSearchOpen(false); setShowResults(false); setQuery(""); }}
                        >
                          <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                            {product.category === "windows" ? "🪟" :
                             product.category === "office" ? "📄" :
                             product.category === "antivirus" ? "🛡️" :
                             product.category === "adobe" ? "🎨" :
                             product.category === "autodesk" ? "📐" : "💾"}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-gray-900 clamp-1">{product.name}</p>
                            <p className="text-xs text-brand-600 font-bold">
                              ₹{product.price.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </Link>
                      ))}
                      <Link
                        href={`/shop?q=${encodeURIComponent(query)}`}
                        className="flex items-center justify-center gap-1 py-3 text-sm text-brand-600 font-semibold hover:bg-brand-50 transition-colors border-t border-gray-100"
                        onClick={() => { setSearchOpen(false); setShowResults(false); }}
                      >
                        See all results for "{query}" →
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 hover:bg-brand-50 border border-gray-200 hover:border-brand-200 transition-all duration-200"
              aria-label={`Shopping cart – ${itemCount} items`}
            >
              <ShoppingCart className="w-5 h-5 text-gray-600" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-brand-600 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 border border-gray-200"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen
                ? <X className="w-5 h-5 text-gray-600" />
                : <Menu className="w-5 h-5 text-gray-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute top-0 right-0 w-[300px] h-full bg-white shadow-xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <span className="font-display font-bold text-brand-950 text-lg">
                DigiWorld<span className="text-brand-600">4U</span>
              </span>
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg bg-gray-100" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile search */}
            <div className="p-4 border-b border-gray-100">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products…"
                    className="input pl-9"
                  />
                </div>
              </form>
            </div>

            {/* Mobile nav links */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all",
                    pathname.startsWith(link.href)
                      ? "bg-brand-50 text-brand-700"
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                >
                  <link.icon className={cn("w-5 h-5", link.color)} />
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-gray-100 mt-2">
                <Link href="/shop" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-gray-50 font-medium">
                  All Products →
                </Link>
                <Link href="/cart" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-gray-50 font-medium">
                  Cart ({itemCount})
                </Link>
              </div>
            </nav>

            {/* Mobile footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <p className="text-xs text-gray-500 text-center">🛡️ SSL Secured · ⚡ Instant Delivery · ✅ Genuine Keys</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
