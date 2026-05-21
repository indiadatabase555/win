"use client";
// components/product/ProductTabsClient.tsx
import React, { useState, useId } from "react";
import { cn } from "@/lib/utils";
import type { Product, ProductReview } from "@/types";
import { Terminal, CheckCircle, AlertTriangle, Star } from "lucide-react";

interface Props {
  product: Product;
  reviews: ProductReview[];
}

type TabId = "description" | "activation" | "requirements" | "reviews";

const TABS: { id: TabId; label: string }[] = [
  { id: "description",  label: "Description" },
  { id: "activation",   label: "Activation Guide" },
  { id: "requirements", label: "System Requirements" },
  { id: "reviews",      label: "Reviews" },
];

export default function ProductTabsClient({ product, reviews }: Props) {
  const [active, setActive] = useState<TabId>("description");
  const uid = useId();

  return (
    <div className="card overflow-hidden" id="reviews">
      {/* Tab list */}
      <div
        role="tablist"
        aria-label="Product information"
        className="flex border-b border-gray-200 overflow-x-auto no-scrollbar bg-gray-50"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`${uid}-tab-${tab.id}`}
            aria-controls={`${uid}-panel-${tab.id}`}
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "tab-btn flex-shrink-0",
              active === tab.id && "active"
            )}
          >
            {tab.label}
            {tab.id === "reviews" && reviews.length > 0 && (
              <span className="ml-1.5 text-xs bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-bold">
                {reviews.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Panels */}
      <div className="p-6 sm:p-8">
        {/* Description */}
        <div
          role="tabpanel"
          id={`${uid}-panel-description`}
          aria-labelledby={`${uid}-tab-description`}
          hidden={active !== "description"}
          className={cn(active === "description" ? "block" : "hidden")}
        >
          <div className="prose max-w-none">
            <h2 className="font-display text-xl font-bold text-brand-950 mb-4">
              About {product.name}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
            <ul className="space-y-2 mb-6">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-gray-700 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="bg-brand-50 rounded-xl p-5 border border-brand-100">
              <h3 className="font-semibold text-brand-900 mb-2">Why Buy from DigiWorld4U?</h3>
              <ul className="space-y-1.5 text-sm text-gray-700">
                {[
                  "100% genuine Microsoft/brand license — verified before dispatch",
                  "Instant delivery to your email — no waiting",
                  "Free step-by-step activation support",
                  "Trusted by 50,000+ customers across India",
                  "Secure SSL-encrypted checkout",
                  "Free key replacement if activation fails",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-brand-500 font-bold">◆</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Activation Guide */}
        <div
          role="tabpanel"
          id={`${uid}-panel-activation`}
          aria-labelledby={`${uid}-tab-activation`}
          hidden={active !== "activation"}
          className={cn(active === "activation" ? "block" : "hidden")}
        >
          <h2 className="font-display text-xl font-bold text-brand-950 mb-2">
            How to Activate {product.shortName}
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Follow these steps to activate your license key. Usually takes under 5 minutes.
            Our support team is available 24/7 if you need help.
          </p>

          <ol className="space-y-6">
            {product.activationSteps.map((step) => (
              <li key={step.step} className="flex gap-5">
                {/* Step number */}
                <div
                  className="flex-shrink-0 w-10 h-10 bg-brand-600 text-white rounded-xl flex items-center justify-center font-display font-bold"
                  aria-hidden="true"
                >
                  {step.step}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>

                  {/* Code snippet */}
                  {step.code && (
                    <div className="mt-3 bg-gray-900 rounded-lg px-4 py-3 flex items-center gap-3">
                      <Terminal className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      <code className="text-blue-300 font-mono text-sm">{step.code}</code>
                    </div>
                  )}

                  {/* Warning */}
                  {step.warning && (
                    <div className="mt-3 flex items-start gap-2 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <p className="text-yellow-700 text-xs leading-relaxed">{step.warning}</p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* Support CTA */}
          <div className="mt-8 bg-brand-50 border border-brand-200 rounded-xl p-5 flex items-start gap-4">
            <div className="text-3xl flex-shrink-0">🎧</div>
            <div>
              <p className="font-semibold text-brand-900 mb-1">Need activation help?</p>
              <p className="text-sm text-gray-600 mb-3">
                Our support team is available 24/7. Contact us via email or WhatsApp for free activation assistance.
              </p>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm py-2 px-4"
              >
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>

        {/* System Requirements */}
        <div
          role="tabpanel"
          id={`${uid}-panel-requirements`}
          aria-labelledby={`${uid}-tab-requirements`}
          hidden={active !== "requirements"}
          className={cn(active === "requirements" ? "block" : "hidden")}
        >
          <h2 className="font-display text-xl font-bold text-brand-950 mb-6">
            System Requirements
          </h2>
          {product.systemRequirements && product.systemRequirements.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {product.systemRequirements.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100"
                >
                  <div className="w-2 h-2 bg-brand-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-gray-900">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <p className="text-gray-500 text-sm">
                Please refer to the software vendor&apos;s official website for detailed system requirements.
              </p>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-6">
            * System requirements may vary with software updates. Refer to official documentation for the latest requirements.
          </p>
        </div>

        {/* Reviews */}
        <div
          role="tabpanel"
          id={`${uid}-panel-reviews`}
          aria-labelledby={`${uid}-tab-reviews`}
          hidden={active !== "reviews"}
          className={cn(active === "reviews" ? "block" : "hidden")}
        >
          <h2 className="font-display text-xl font-bold text-brand-950 mb-6">
            Customer Reviews
          </h2>

          {/* Rating summary */}
          <div className="bg-brand-50 rounded-2xl p-6 border border-brand-100 flex flex-col sm:flex-row gap-6 items-center mb-8">
            <div className="text-center flex-shrink-0">
              <p className="font-display text-6xl font-extrabold text-brand-700">
                {product.rating}
              </p>
              <div className="flex items-center justify-center gap-0.5 mt-1">
                {[1,2,3,4,5].map((s) => (
                  <Star
                    key={s}
                    className={cn(
                      "w-5 h-5",
                      s <= Math.round(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-gray-200 text-gray-200"
                    )}
                  />
                ))}
              </div>
              <p className="text-gray-500 text-xs mt-1">{product.reviewCount} reviews</p>
            </div>

            {/* Rating bars */}
            <div className="flex-1 w-full space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const pct = star === 5 ? 88 : star === 4 ? 8 : star === 3 ? 2 : 1;
                return (
                  <div key={star} className="flex items-center gap-2 text-sm">
                    <span className="w-6 text-right text-gray-500 flex-shrink-0">{star}★</span>
                    <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-gray-400 text-xs w-8 flex-shrink-0">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review cards */}
          {reviews.length > 0 ? (
            <div className="space-y-5">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="border border-gray-100 rounded-2xl p-5"
                  itemScope
                  itemType="https://schema.org/Review"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center font-bold text-brand-700 flex-shrink-0">
                        {review.author[0]}
                      </div>
                      <div>
                        <p
                          className="font-semibold text-gray-900 text-sm"
                          itemProp="author"
                          itemScope
                          itemType="https://schema.org/Person"
                        >
                          <span itemProp="name">{review.author}</span>
                        </p>
                        <p className="text-gray-400 text-xs">{review.location} · {review.date}</p>
                      </div>
                    </div>
                    <div
                      className="flex items-center gap-0.5"
                      itemProp="reviewRating"
                      itemScope
                      itemType="https://schema.org/Rating"
                    >
                      <meta itemProp="ratingValue" content={review.rating.toString()} />
                      {[1,2,3,4,5].map((s) => (
                        <Star
                          key={s}
                          className={cn(
                            "w-4 h-4",
                            s <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-gray-200 text-gray-200"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{review.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed" itemProp="reviewBody">
                    {review.body}
                  </p>
                  {review.verified && (
                    <p className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Verified Purchase
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-400">
              <Star className="w-10 h-10 mx-auto mb-3 text-gray-200" />
              <p>No reviews yet. Be the first to review this product!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
