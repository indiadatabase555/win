// app/product/[slug]/page.tsx — Full product detail page
import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
  getProductReviews,
  SITE_CONFIG,
  getDiscountPercent,
} from "@/lib/products";
import { absoluteUrl } from "@/lib/utils";
import {
  ProductSchema,
  BreadcrumbSchema,
} from "@/components/seo/SchemaRenderer";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import ProductCard from "@/components/product/ProductCard";
import type { BreadcrumbItem } from "@/types";

// ─── Static params for all products ────────────────────────────────────────
export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

// ─── Dynamic metadata ───────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product Not Found" };

  const url = absoluteUrl(`/product/${product.slug}`);
  const imageUrl = absoluteUrl(product.ogImage);

  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.metaTitle,
      description: product.metaDescription,
      url,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: product.images[0]?.alt ?? product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.metaTitle,
      description: product.metaDescription,
      images: [imageUrl],
    },
  };
}

// ─── Page component ─────────────────────────────────────────────────────────
export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const reviews = getProductReviews(product.id);
  const discount = getDiscountPercent(product.price, product.mrp);
  const savings = product.mrp - product.price;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: "/" },
    { name: SITE_CONFIG.name, url: "/" },
    {
      name: product.category.charAt(0).toUpperCase() + product.category.slice(1),
      url: `/product-category/${product.category}`,
    },
    { name: product.shortName, url: `/product/${product.slug}` },
  ];

  const CAT_ICON: Record<string, string> = {
    windows: "🪟", office: "📄", antivirus: "🛡️",
    adobe: "🎨", autodesk: "📐", server: "🖥️", combo: "🎁",
  };

  return (
    <>
      {/* JSON-LD Schemas */}
      <ProductSchema product={product} />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Breadcrumb */}
      <nav
        className="container-site py-3"
        aria-label="Breadcrumb"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        <ol className="flex items-center flex-wrap gap-1 text-sm text-gray-500">
          {breadcrumbs.map((crumb, i) => (
            <li
              key={crumb.url}
              className="flex items-center gap-1"
              itemProp="itemListElement"
              itemScope
              itemType="https://schema.org/ListItem"
            >
              {i < breadcrumbs.length - 1 ? (
                <>
                  <Link
                    href={crumb.url}
                    className="hover:text-brand-600 transition-colors"
                    itemProp="item"
                  >
                    <span itemProp="name">{crumb.name}</span>
                  </Link>
                  <span className="text-gray-300 ml-1" aria-hidden="true">›</span>
                </>
              ) : (
                <span className="text-gray-800 font-medium" itemProp="name">
                  {crumb.name}
                </span>
              )}
              <meta itemProp="position" content={String(i + 1)} />
            </li>
          ))}
        </ol>
      </nav>

      {/* Main product section */}
      <section
        className="container-site pb-12"
        itemScope
        itemType="https://schema.org/Product"
      >
        <meta itemProp="name" content={product.name} />
        <meta itemProp="sku" content={product.sku} />
        <meta itemProp="brand" content={product.brand} />
        <meta itemProp="description" content={product.description} />

        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">
          {/* ── LEFT: Image / Visual ── */}
          <div>
            {/* Main visual */}
            <div className="relative aspect-square max-w-lg mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-brand-50 to-blue-100 border border-gray-100 flex items-center justify-center">
              <span className="text-8xl select-none">{CAT_ICON[product.category] ?? "💾"}</span>
              {/* In production, replace with: */}
              {/* <Image
                src={product.images[0].src}
                alt={product.images[0].alt}
                fill
                className="object-contain p-8"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              /> */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.badge && (
                  <span className="badge badge-primary">{product.badge}</span>
                )}
                <span className="badge badge-red">{discount}% OFF</span>
              </div>
            </div>

            {/* Trust row */}
            <div className="grid grid-cols-3 gap-3 mt-5">
              {[
                { icon: "🔒", label: "Secure Payment" },
                { icon: "📧", label: "Instant Delivery" },
                { icon: "🛡️", label: "100% Genuine" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100"
                >
                  <p className="text-xl mb-1" aria-hidden="true">{icon}</p>
                  <p className="text-xs font-medium text-gray-700">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Details & Purchase ── */}
          <div className="flex flex-col">
            {/* Category pill & stock */}
            <div className="flex items-center gap-2 mb-3">
              <Link
                href={`/product-category/${product.category}`}
                className="text-xs bg-brand-50 text-brand-700 font-semibold px-3 py-1 rounded-full hover:bg-brand-100 transition-colors"
              >
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </Link>
              {product.inStock ? (
                <span className="flex items-center gap-1 text-xs text-green-600 font-semibold bg-green-50 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
                  In Stock
                </span>
              ) : (
                <span className="badge bg-red-100 text-red-700">Out of Stock</span>
              )}
            </div>

            {/* H1 */}
            <h1
              className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950 leading-tight mb-4"
              itemProp="name"
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div
              className="flex items-center gap-3 mb-5"
              itemProp="aggregateRating"
              itemScope
              itemType="https://schema.org/AggregateRating"
            >
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map((s) => (
                  <span
                    key={s}
                    className={s <= Math.round(product.rating) ? "text-yellow-400" : "text-gray-300"}
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-800">
                <meta itemProp="ratingValue" content={product.rating.toString()} />
                <meta itemProp="reviewCount" content={product.reviewCount.toString()} />
                {product.rating}/5
              </span>
              <Link
                href="#reviews"
                className="text-sm text-brand-600 hover:underline"
              >
                ({product.reviewCount} reviews)
              </Link>
            </div>

            {/* Price block */}
            <div
              className="bg-brand-50 rounded-2xl p-5 mb-6 border border-brand-100"
              itemProp="offers"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <link itemProp="availability" href="https://schema.org/InStock" />
              <meta itemProp="priceCurrency" content="INR" />
              <meta itemProp="price" content={product.price.toString()} />
              <meta itemProp="url" content={absoluteUrl(`/product/${product.slug}`)} />

              <div className="flex items-end gap-3 mb-2">
                <span
                  className="font-display text-4xl font-extrabold text-brand-700"
                  itemProp="price"
                >
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xl text-gray-400 line-through mb-0.5">
                  ₹{product.mrp.toLocaleString("en-IN")}
                </span>
                <span className="badge badge-red text-sm mb-0.5">{discount}% OFF</span>
              </div>
              <p className="text-green-600 text-sm font-semibold flex items-center gap-1.5">
                <span className="w-4 h-4 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">✓</span>
                You save ₹{savings.toLocaleString("en-IN")} on this purchase!
              </p>
              <p className="text-gray-400 text-xs mt-1">Inclusive of all taxes.</p>
            </div>

            {/* Spec table */}
            <div className="mb-6">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">
                Product Details
              </h2>
              <dl className="rounded-xl border border-gray-100 overflow-hidden divide-y divide-gray-100 text-sm">
                {[
                  { dt: "License Type", dd: product.licenseType },
                  { dt: "Validity", dd: product.validity },
                  { dt: "Devices", dd: `${product.devices} ${product.devices === 1 ? "PC" : "PCs"}` },
                  { dt: "Delivery", dd: `${product.deliveryMethod} (${product.deliveryTime})` },
                  { dt: "SKU", dd: product.sku },
                ].map(({ dt, dd }) => (
                  <div key={dt} className="flex">
                    <dt className="w-2/5 bg-gray-50 px-4 py-2.5 font-medium text-gray-600">{dt}</dt>
                    <dd className="flex-1 px-4 py-2.5 text-gray-800 font-medium">{dd}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Client interactive section (ATC, quantity, sticky bar) */}
            <ProductDetailClient product={product} />
          </div>
        </div>

        {/* ── TABS: Description / Activation / System Req / Reviews ── */}
        <div className="mt-14" id="product-tabs">
          <ProductTabsClient
            product={product}
            reviews={reviews}
          />
        </div>
      </section>

      {/* ── RELATED PRODUCTS ── */}
      {related.length > 0 && (
        <section className="section bg-gray-50" aria-labelledby="related-heading">
          <div className="container-site">
            <h2 id="related-heading" className="font-display text-2xl font-extrabold text-brand-950 mb-8">
              You May Also Like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

// ─── Server component for tabs (content only) ────────────────────────────────
import ProductTabsClient from "@/components/product/ProductTabsClient";
