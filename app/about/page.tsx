// app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Zap, HeadphonesIcon, Award, Users, Package, Star, Clock } from "lucide-react";
import { SITE_CONFIG, CATEGORY_META } from "@/lib/products";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us – India's Trusted Software License Store",
  description:
    "Learn about DigiWorld4U — India's most trusted digital software license store. 50,000+ customers, 100% genuine licenses, 7+ years in business.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About DigiWorld4U – Trusted Software Licenses Since 2018",
    description:
      "50,000+ happy customers. 100% genuine licenses. Instant delivery. Free support. India's #1 digital software license store.",
    url: absoluteUrl("/about"),
    images: [{ url: absoluteUrl("/images/og-default.webp"), width: 1200, height: 630 }],
  },
};

const STATS = [
  { icon: Users, value: "50,000+", label: "Happy Customers", color: "text-blue-600" },
  { icon: Package, value: "150+", label: "Products Available", color: "text-orange-500" },
  { icon: Star, value: "4.9★", label: "Average Rating", color: "text-yellow-500" },
  { icon: Clock, value: "7+", label: "Years in Business", color: "text-green-600" },
];

const VALUES = [
  {
    icon: Shield,
    title: "100% Genuine Licenses",
    desc: "Every key is sourced from authorized Microsoft partners and distributors. We verify every key before delivery. No grey market, no pirated software — ever.",
  },
  {
    icon: Zap,
    title: "Instant Digital Delivery",
    desc: "Your license key lands in your inbox within 2–15 minutes of successful payment. We operate 24/7 — holidays, weekends, midnight — delivery never stops.",
  },
  {
    icon: HeadphonesIcon,
    title: "Free Lifetime Support",
    desc: "Stuck on activation? Our expert team provides step-by-step help via email, WhatsApp, and live chat — completely free, forever, for every product we sell.",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    desc: "We consistently offer the lowest prices for genuine licenses in India. Found it cheaper elsewhere? Contact us and we'll match it — or beat it.",
  },
];

const CATEGORIES_SHOWCASE = Object.entries(CATEGORY_META).slice(0, 6);

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero py-14 sm:py-20">
        <div className="container-site text-center">
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center justify-center gap-1 text-sm text-blue-200">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">About Us</li>
            </ol>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            About DigiWorld4U
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto leading-relaxed">
            India&apos;s most trusted digital software license store. Serving 50,000+ customers with
            genuine, affordable software keys since 2018.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-14" aria-label="Company statistics">
        <div className="container-site">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {STATS.map(({ icon: Icon, value, label, color }) => (
              <div key={label}>
                <Icon className={`w-8 h-8 ${color} mx-auto mb-2`} />
                <p className="font-display text-3xl font-extrabold text-brand-700 mb-1">{value}</p>
                <p className="text-gray-500 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-gray-50 py-14 sm:py-20">
        <div className="container-site">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-brand-950 mb-5">
                Our Mission
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At DigiWorld4U, we believe that access to genuine, licensed software should be
                  affordable for everyone — from individual users and students to large enterprises.
                </p>
                <p>
                  We source our licenses directly from <strong>authorized Microsoft distribution
                  channels</strong> and registered partners, ensuring every key is 100% authentic
                  and fully activatable.
                </p>
                <p>
                  Our commitment: deliver your license instantly, guide you through activation with
                  clear instructions, and stand behind every purchase with free support and a
                  hassle-free replacement guarantee.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/shop" className="btn-primary">Browse Products</Link>
                <Link href="/contact" className="btn-secondary">Contact Us</Link>
              </div>
            </div>

            {/* Product category showcase */}
            <div className="grid grid-cols-2 gap-4">
              {CATEGORIES_SHOWCASE.map(([slug, meta]) => (
                <Link
                  key={slug}
                  href={`/product-category/${slug}`}
                  className="card-hover p-5 flex items-start gap-3"
                >
                  <span className="text-2xl flex-shrink-0">{meta.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{meta.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5 clamp-2">{meta.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold text-brand-950 text-center mb-12">
            Why 50,000+ Customers Choose Us
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 flex items-start gap-5">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-950 py-14 sm:py-20">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold text-white text-center mb-12">
            What Customers Say
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                name: "Rajesh K.", location: "Mumbai", rating: 5,
                text: "Got Windows 11 Pro key within 2 minutes of payment. Activation was smooth. Highly recommended for genuine licenses at affordable prices.",
              },
              {
                name: "Priya S.", location: "Bangalore", rating: 5,
                text: "Bought Office 2024 Pro Plus. The activation guide was very clear. Support team helped me finish setup in under 10 minutes. 10/10!",
              },
              {
                name: "Amit D.", location: "Delhi", rating: 5,
                text: "Kaspersky Total Security at this price is unbeatable. Received the key instantly and it activated perfectly. Will definitely order again!",
              },
            ].map(({ name, location, rating, text }) => (
              <article key={name} className="glass rounded-2xl p-6">
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-blue-100 text-sm leading-relaxed mb-4">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{name}</p>
                    <p className="text-blue-300 text-xs">{location} · Verified Buyer</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-14 text-center">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold text-brand-950 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Join 50,000+ satisfied customers. Browse our genuine software licenses and get instant delivery today.
          </p>
          <Link href="/shop" className="btn-primary text-base px-10 py-4">
            Browse All Products
          </Link>
        </div>
      </section>
    </>
  );
}
