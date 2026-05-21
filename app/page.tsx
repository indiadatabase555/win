// app/page.tsx — Homepage
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Shield, Zap, CheckCircle, HeadphonesIcon, ArrowRight,
  Star, ChevronRight, Lock, RefreshCw, Award,
} from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { FAQSchema, OrganizationSchema } from "@/components/seo/SchemaRenderer";
import { PRODUCTS, CATEGORY_META, SITE_CONFIG, getFeaturedProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} – Genuine Software License Keys at Best Price`,
  description: SITE_CONFIG.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_CONFIG.name} – Genuine Software Licenses`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    images: [{ url: absoluteUrl("/images/og-default.webp"), width: 1200, height: 630 }],
  },
};

const FAQS = [
  {
    question: "Are the software license keys sold on DigiWorld4U genuine?",
    answer: "Yes, 100%. All license keys sold on DigiWorld4U are sourced from authorized Microsoft partners and resellers. Every key is verified before delivery. We provide genuine OEM and retail licenses for Windows, MS Office, Antivirus, Adobe, and Autodesk software.",
  },
  {
    question: "How quickly will I receive my license key?",
    answer: "License keys are delivered instantly to your registered email address within 2–15 minutes of successful payment. Check your spam/junk folder if not received. Our support team is available 24/7 if you face any issues.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept UPI (GPay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking (all major banks), and digital wallets. All payments are processed through SSL-encrypted, PCI-DSS compliant gateways.",
  },
  {
    question: "Do you offer a refund or replacement if the key doesn't work?",
    answer: "Yes! We offer a free key replacement within 7 days if the license key you received is invalid, already used, or fails to activate. Contact our support team with your Order ID and we'll resolve it within 24 hours.",
  },
  {
    question: "Can I use Windows 11 Pro key on multiple PCs?",
    answer: "No. Each license key activates on exactly 1 PC (unless specified as multi-device or volume license). For multiple PCs, please purchase individual licenses or our enterprise volume packs.",
  },
  {
    question: "What is the difference between OEM and Retail license keys?",
    answer: "OEM licenses are tied to the first PC they activate on and offer lifetime validity. Retail licenses can be transferred to a new PC if you uninstall from the old one. Both are 100% genuine Microsoft keys. Check individual product pages for license type details.",
  },
];

const CATEGORIES = [
  { slug: "windows", name: "Windows", icon: "🪟", desc: "Win 10/11 Pro, Home, Enterprise", from: "₹699" },
  { slug: "office", name: "MS Office", icon: "📄", desc: "Office 2021/2024, 365", from: "₹799" },
  { slug: "antivirus", name: "Antivirus", icon: "🛡️", desc: "Kaspersky, Quick Heal, Norton", from: "₹199" },
  { slug: "adobe", name: "Adobe", icon: "🎨", desc: "Acrobat Pro DC Lifetime", from: "₹1,099" },
  { slug: "autodesk", name: "Autodesk", icon: "📐", desc: "AutoCAD, Revit, Fusion 360", from: "₹2,999" },
  { slug: "server", name: "Server", icon: "🖥️", desc: "Win Server 2019–2025 + SQL", from: "₹2,499" },
  { slug: "combo", name: "Combos", icon: "🎁", desc: "Windows + Office bundles", from: "₹1,099" },
];

const HOW_IT_WORKS = [
  { step: 1, icon: "🛒", title: "Choose & Order", desc: "Select your software license and complete checkout securely in under 2 minutes." },
  { step: 2, icon: "💳", title: "Pay Securely", desc: "Pay via UPI, card, net banking, or wallet — SSL-encrypted, 100% safe." },
  { step: 3, icon: "📧", title: "Receive Key Instantly", desc: "Your license key lands in your inbox within 2–15 minutes of payment." },
  { step: 4, icon: "✅", title: "Activate & Enjoy", desc: "Follow our step-by-step activation guide. Free support if you need help." },
];

const TRUST_STATS = [
  { value: "50,000+", label: "Happy Customers" },
  { value: "150+", label: "Products" },
  { value: "4.9★", label: "Avg Rating" },
  { value: "7+", label: "Years in Business" },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) =>
    ["win11pro", "office2024pp", "kts1y", "combo11off2024"].includes(p.id)
  );
  const windowsProducts = PRODUCTS.filter((p) => p.category === "windows").slice(0, 4);
  const antivirusProducts = PRODUCTS.filter((p) => p.category === "antivirus").slice(0, 4);

  return (
    <>
      <FAQSchema faqs={FAQS} />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="bg-hero relative overflow-hidden" aria-labelledby="hero-heading">
        {/* Background orbs */}
        <div className="absolute top-[-80px] right-[-40px] w-80 h-80 bg-blue-400 rounded-full opacity-20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] left-[-60px] w-96 h-96 bg-brand-300 rounded-full opacity-15 blur-3xl pointer-events-none" />

        <div className="container-site py-16 sm:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero copy */}
            <div>
              <div className="inline-flex items-center gap-2 glass text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse" />
                Instant Digital Delivery · 50,000+ Customers
              </div>

              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
              >
                Genuine Software
                <br />
                <span className="text-accent">Licenses at the</span>
                <br />
                Best Price
              </h1>

              <p className="text-blue-100 text-lg mb-8 max-w-lg leading-relaxed">
                Buy 100% authentic license keys for Windows, MS Office, Antivirus, Adobe &amp; Autodesk.
                Delivered instantly to your inbox — no waiting, no compromise.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="btn-accent text-base px-8 py-4 shadow-glow hover:shadow-none">
                  Shop All Products
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/product-category/combo" className="glass hover:bg-white/20 text-white font-semibold px-6 py-4 rounded-xl transition-all duration-200 flex items-center gap-2 text-base">
                  🎁 Combo Deals
                </Link>
              </div>

              {/* Mini trust signals */}
              <div className="flex flex-wrap gap-6 mt-10">
                {[
                  { icon: CheckCircle, text: "Lifetime Validity" },
                  { icon: Lock, text: "Secure Checkout" },
                  { icon: HeadphonesIcon, text: "24/7 Support" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-blue-100 text-sm">
                    <Icon className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero product cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4" aria-hidden="true">
              {[
                { icon: "🪟", name: "Windows 11 Pro", sub: "Lifetime · Instant Delivery", price: "₹899", mrp: "₹2,499" },
                { icon: "📄", name: "Office 2024 Pro Plus", sub: "Lifetime · DVD + Digital", price: "₹1,299", mrp: "₹3,999", mt: true },
                { icon: "🛡️", name: "Kaspersky Total Security", sub: "1 User · 3 Year", price: "₹549", mrp: "₹1,899" },
                { icon: "🎨", name: "Adobe Acrobat Pro DC", sub: "Lifetime Serial Key", price: "₹1,499", mrp: "₹4,999", mt: true },
              ].map(({ icon, name, sub, price, mrp, mt }) => (
                <div
                  key={name}
                  className={`glass rounded-2xl p-5 cursor-default ${mt ? "mt-6" : ""}`}
                >
                  <div className="w-10 h-10 bg-white/20 rounded-xl mb-3 flex items-center justify-center text-xl">
                    {icon}
                  </div>
                  <p className="text-white font-semibold text-sm mb-1">{name}</p>
                  <p className="text-blue-200 text-xs mb-3">{sub}</p>
                  <p className="text-accent font-bold text-xl">{price}</p>
                  <p className="text-blue-300 text-xs line-through">{mrp}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STATS ──────────────────────────────────────────── */}
      <section className="bg-brand-50 border-y border-brand-100 py-5" aria-label="Trust statistics">
        <div className="container-site">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {TRUST_STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-2xl font-extrabold text-brand-700">{value}</p>
                <p className="text-sm text-gray-500 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORY GRID ────────────────────────────────────────── */}
      <section className="section bg-white" aria-labelledby="categories-heading">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 id="categories-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-brand-950 mb-3">
              Browse by Category
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Find the right software license for your needs — home, business, or enterprise.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map(({ slug, name, icon, desc, from }) => (
              <Link
                key={slug}
                href={`/product-category/${slug}`}
                className="group card-hover p-5 flex flex-col items-center text-center"
                aria-label={`Shop ${name}`}
              >
                <div className="w-14 h-14 bg-brand-50 group-hover:bg-brand-100 rounded-2xl flex items-center justify-center mb-3 transition-colors text-3xl">
                  {icon}
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-1 group-hover:text-brand-700 transition-colors">
                  {name}
                </h3>
                <p className="text-xs text-gray-500 mb-2">{desc}</p>
                <p className="text-xs font-bold text-brand-600">From {from}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────────── */}
      <section className="section bg-gray-50" aria-labelledby="featured-heading">
        <div className="container-site">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 id="featured-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950">
                Best Selling Licenses
              </h2>
              <p className="text-gray-500 text-sm mt-1">Trusted by thousands of customers</p>
            </div>
            <Link href="/shop" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800 transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WINDOWS SECTION ──────────────────────────────────────── */}
      <section className="section bg-white" aria-labelledby="windows-heading">
        <div className="container-site">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 id="windows-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950">
                Windows Licenses
              </h2>
              <p className="text-gray-500 text-sm mt-1">Genuine Microsoft Windows keys — instant email delivery</p>
            </div>
            <Link href="/product-category/windows" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {windowsProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section className="section bg-brand-950 text-white" aria-labelledby="how-heading">
        <div className="container-site">
          <h2 id="how-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-center mb-14">
            How It Works
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map(({ step, icon, title, desc }) => (
              <article key={step} className="text-center">
                <div className="w-16 h-16 bg-brand-700/60 rounded-2xl flex items-center justify-center mx-auto mb-5 text-3xl">
                  {icon}
                </div>
                <p className="text-brand-300 text-xs font-bold uppercase tracking-widest mb-2">
                  Step {step}
                </p>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── ANTIVIRUS SECTION ────────────────────────────────────── */}
      <section className="section bg-white" aria-labelledby="av-heading">
        <div className="container-site">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 id="av-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950">
                Antivirus & Security
              </h2>
              <p className="text-gray-500 text-sm mt-1">Protect your devices with top-rated security software</p>
            </div>
            <Link href="/product-category/antivirus" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-800">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {antivirusProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST SIGNALS ────────────────────────────────────────── */}
      <section className="section bg-gray-50" aria-labelledby="trust-heading">
        <div className="container-site">
          <h2 id="trust-heading" className="font-display text-3xl font-extrabold text-brand-950 text-center mb-12">
            Why 50,000+ Customers Trust Us
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "100% Genuine Licenses", desc: "Every key is sourced from authorized channels and verified before delivery." },
              { icon: Zap, title: "Instant Email Delivery", desc: "Receive your license key within 2–15 minutes of payment confirmation." },
              { icon: HeadphonesIcon, title: "Free 24/7 Support", desc: "Expert activation help via email, WhatsApp, and live chat — always free." },
              { icon: RefreshCw, title: "Hassle-Free Replacement", desc: "Key not working? We replace it for free within 7 days — no questions asked." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="section bg-white" aria-labelledby="faq-heading">
        <div className="container-site max-w-3xl">
          <h2 id="faq-heading" className="font-display text-3xl font-extrabold text-brand-950 text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="card p-5 group" open={i === 0}>
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900 list-none">
                  {faq.question}
                  <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform duration-200 flex-shrink-0 ml-3" />
                </summary>
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────── */}
      <section className="section bg-brand-600" aria-labelledby="cta-heading">
        <div className="container-site text-center">
          <Award className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 id="cta-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Need a Bulk or Enterprise License?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Special pricing for businesses, schools, and IT professionals. Contact us for a custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact?type=bulk" className="btn-accent text-base px-8 py-4">
              Get Bulk Pricing
            </Link>
            <Link href="/shop" className="glass hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-base">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
