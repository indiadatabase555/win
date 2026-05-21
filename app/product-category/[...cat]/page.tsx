// app/product-category/[...cat]/page.tsx
import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORY_META, PRODUCTS, getProductsByCategory, SITE_CONFIG } from "@/lib/products";
import { BreadcrumbSchema } from "@/components/seo/SchemaRenderer";
import CategoryPageClient from "@/components/category/CategoryPageClient";
import { absoluteUrl } from "@/lib/utils";
import type { BreadcrumbItem } from "@/types";

// ─── Static params ──────────────────────────────────────────────────────────
export async function generateStaticParams() {
  return Object.keys(CATEGORY_META).map((slug) => ({ cat: [slug] }));
}

// ─── Dynamic metadata ───────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: { cat: string[] };
}): Promise<Metadata> {
  const slug = params.cat[0];
  const meta = CATEGORY_META[slug];
  if (!meta) return { title: "Category Not Found" };

  const url = `/product-category/${slug}`;
  return {
    title: meta.metaTitle,
    description: meta.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: meta.metaTitle,
      description: meta.metaDescription,
      url: absoluteUrl(url),
      images: [{ url: absoluteUrl("/images/og-default.webp"), width: 1200, height: 630 }],
    },
  };
}

// ─── Page ───────────────────────────────────────────────────────────────────
export default function CategoryPage({
  params,
}: {
  params: { cat: string[] };
}) {
  const slug = params.cat[0];
  const meta = CATEGORY_META[slug];
  if (!meta) notFound();

  const products = getProductsByCategory(slug);
  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: "/" },
    { name: meta.name, url: `/product-category/${slug}` },
  ];

  // Extract unique brands & validities for filters
  const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
  const validities = Array.from(new Set(products.map((p) => p.validity))).sort();
  const maxPrice = Math.max(...products.map((p) => p.price), 5000);

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section className="bg-hero py-10 sm:py-14" aria-labelledby="cat-heading">
        <div className="container-site">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1 text-sm text-blue-200">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">{meta.name}</li>
            </ol>
          </nav>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl" aria-hidden="true">{meta.icon}</span>
                <h1
                  id="cat-heading"
                  className="font-display text-3xl sm:text-4xl font-extrabold text-white"
                >
                  {meta.name}
                </h1>
              </div>
              <p className="text-blue-200 max-w-xl text-sm leading-relaxed">
                {meta.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                {["✅ 100% Genuine", "⚡ Instant Delivery", "🛡️ 24/7 Support"].map((b) => (
                  <span
                    key={b}
                    className="glass text-white text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass border border-white/20 rounded-2xl p-4 text-center flex-shrink-0">
              <p className="font-display text-3xl font-extrabold text-accent">{products.length}</p>
              <p className="text-blue-200 text-xs mt-1">Products Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client interactive section with filters + grid */}
      <CategoryPageClient
        products={products}
        meta={meta}
        brands={brands}
        validities={validities}
        maxPrice={maxPrice}
      />

      {/* SEO Content Silo */}
      <section className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="container-site max-w-3xl">
          <h2 className="font-display text-xl font-bold text-brand-950 mb-4">
            Buy {meta.name} Online in India
          </h2>
          <div className="text-sm text-gray-600 leading-relaxed space-y-3">
            <p>
              Looking to buy genuine <strong>{meta.name.toLowerCase()}</strong> at the best price in India?{" "}
              {SITE_CONFIG.name} offers 100% authentic license keys with instant email delivery.
            </p>
            <p>
              All licenses are sourced from authorized channels and verified before delivery.
              Our {meta.name.toLowerCase()} are compatible with the latest Windows versions
              and include free activation support from our expert team.
            </p>
            <p>
              Whether you&apos;re a home user, business, or IT professional,{" "}
              {SITE_CONFIG.name} has the right {meta.name.toLowerCase()} plan for you.
              Trusted by 50,000+ customers across India with a 4.9★ average rating.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
