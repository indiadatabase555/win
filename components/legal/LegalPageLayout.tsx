// components/legal/LegalPageLayout.tsx
import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LegalSection {
  heading: string;
  content: React.ReactNode;
}

interface Props {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
  breadcrumb: string;
}

const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Returns & Refunds", href: "/returns" },
  { label: "Shipping Policy", href: "/shipping" },
];

export default function LegalPageLayout({ title, lastUpdated, intro, sections, breadcrumb }: Props) {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero py-10 sm:py-14">
        <div className="container-site">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm text-blue-200">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">{breadcrumb}</li>
            </ol>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-2">{title}</h1>
          <p className="text-blue-300 text-sm">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <div className="container-site py-12">
        <div className="grid lg:grid-cols-4 gap-10">
          {/* Sidebar nav */}
          <aside className="lg:col-span-1">
            <div className="card p-4 sticky top-20">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 px-2">Legal Pages</p>
              <nav>
                {LEGAL_NAV.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      breadcrumb === label
                        ? "bg-brand-50 text-brand-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    )}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="lg:col-span-3">
            <div className="card p-8">
              {/* Intro */}
              <p className="text-gray-600 leading-relaxed mb-8 pb-8 border-b border-gray-100 text-base">{intro}</p>

              {/* Sections */}
              <div className="space-y-8">
                {sections.map(({ heading, content }, i) => (
                  <section key={i}>
                    <h2 className="font-display text-lg font-bold text-brand-950 mb-3 pb-2 border-b border-gray-100">
                      {i + 1}. {heading}
                    </h2>
                    <div className="text-gray-600 text-sm leading-relaxed space-y-3">{content}</div>
                  </section>
                ))}
              </div>

              {/* Contact footer */}
              <div className="mt-10 pt-8 border-t border-gray-100 bg-brand-50 rounded-xl p-5">
                <p className="font-semibold text-brand-900 mb-1">Questions about this policy?</p>
                <p className="text-sm text-gray-600 mb-3">Contact our support team for clarification on any of our policies.</p>
                <Link href="/contact" className="btn-primary text-sm py-2.5 px-5">
                  Contact Support
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
