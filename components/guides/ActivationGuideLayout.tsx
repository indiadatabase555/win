// components/guides/ActivationGuideLayout.tsx
import React from "react";
import Link from "next/link";
import { Terminal, AlertTriangle, CheckCircle, ChevronRight, HeadphonesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GuideStep {
  step: number;
  title: string;
  description: string;
  code?: string;
  warning?: string;
}

export interface FAQ { q: string; a: string; }

export interface GuideData {
  icon: string;
  title: string;
  slug: string;
  intro: string;
  warning?: string;
  methods: Array<{ id: string; label: string; steps: GuideStep[] }>;
  faqs: FAQ[];
  relatedProduct: { name: string; href: string };
}

interface Props {
  guide: GuideData;
  related: Array<{ icon: string; title: string; href: string }>;
}

export default function ActivationGuideLayout({ guide, related }: Props) {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero py-12">
        <div className="container-site">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm text-blue-200">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li className="text-blue-400">›</li>
              <li><Link href="/guides" className="hover:text-white">Guides</Link></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">{guide.title}</li>
            </ol>
          </nav>
          <div className="flex items-start gap-4">
            <span className="text-5xl">{guide.icon}</span>
            <div>
              <span className="inline-block bg-green-500/20 text-green-300 text-xs font-bold px-3 py-1 rounded-full mb-3">
                Free Guide
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-2">
                {guide.title}
              </h1>
              <p className="text-blue-200 max-w-2xl">{guide.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site py-10">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Warning */}
            {guide.warning && (
              <div className="flex items-start gap-3 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-yellow-800 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: guide.warning }} />
              </div>
            )}

            {/* Methods */}
            {guide.methods.map((method) => (
              <div key={method.id} className="card overflow-hidden">
                <div className="bg-brand-50 border-b border-brand-100 px-6 py-4">
                  <h2 className="font-display font-bold text-brand-900">{method.label}</h2>
                </div>
                <div className="p-6">
                  <ol className="space-y-6">
                    {method.steps.map((step) => (
                      <li key={step.step} className="flex gap-5">
                        <div className="w-9 h-9 bg-brand-600 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">
                          {step.step}
                        </div>
                        <div className="flex-1 pt-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                          <p className="text-gray-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: step.description }} />
                          {step.code && (
                            <div className="mt-3 bg-gray-900 rounded-lg px-4 py-3 flex items-center gap-3">
                              <Terminal className="w-4 h-4 text-blue-400 flex-shrink-0" />
                              <code className="text-blue-300 font-mono text-sm">{step.code}</code>
                            </div>
                          )}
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
                </div>
              </div>
            ))}

            {/* Support CTA */}
            <div className="card p-6 bg-brand-50 border-brand-200 flex items-start gap-4">
              <HeadphonesIcon className="w-8 h-8 text-brand-600 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-brand-900 mb-1">Need activation help?</p>
                <p className="text-sm text-gray-600 mb-3">
                  Our team is available 24/7. Contact us via email or WhatsApp for free activation assistance.
                </p>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm py-2 px-5"
                >
                  WhatsApp Support
                </a>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-display text-xl font-bold text-brand-950 mb-5">FAQs</h2>
              <div className="space-y-3">
                {guide.faqs.map((faq, i) => (
                  <details key={i} className="card overflow-hidden group">
                    <summary className="px-5 py-4 flex items-center justify-between cursor-pointer font-semibold text-sm text-gray-900 list-none hover:text-brand-700">
                      {faq.q}
                      <ChevronRight className="w-4 h-4 text-gray-400 group-open:rotate-90 transition-transform duration-200 flex-shrink-0 ml-3" />
                    </summary>
                    <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Related product */}
            <div className="card p-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Related Product</p>
              <Link
                href={guide.relatedProduct.href}
                className="flex items-center gap-3 group mb-4"
              >
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {guide.icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-brand-700 leading-snug">
                    {guide.relatedProduct.name}
                  </p>
                  <p className="text-xs text-green-600 font-semibold mt-0.5">In Stock · Instant Delivery</p>
                </div>
              </Link>
              <Link href={guide.relatedProduct.href} className="btn-primary w-full text-sm py-2.5">
                Buy Now →
              </Link>
            </div>

            {/* Other guides */}
            <div className="card p-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">More Guides</p>
              <div className="space-y-2">
                {related.map(({ icon, title, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-brand-50 transition-colors group"
                  >
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm text-gray-700 group-hover:text-brand-700 font-medium">{title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Checklist */}
            <div className="card p-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Before You Start</p>
              <ul className="space-y-2">
                {[
                  "Stable internet connection",
                  "License key from your email",
                  "Admin rights on your PC",
                  "Product already installed",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
