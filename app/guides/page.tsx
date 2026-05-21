// app/guides/page.tsx — Activation guides hub
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, BookOpen } from "lucide-react";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Software Activation Guides – Step by Step | DigiWorld4U",
  description:
    "Free step-by-step activation guides for Windows 10/11, MS Office 2021/2024, Office 365, and Antivirus software. Activate your license key in minutes.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Software Activation Guides | DigiWorld4U",
    description: "Free step-by-step guides for Windows, Office, and Antivirus activation.",
    url: absoluteUrl("/guides"),
    images: [{ url: absoluteUrl("/images/og-default.webp"), width: 1200, height: 630 }],
  },
};

const GUIDES = [
  {
    icon: "🪟",
    title: "Windows 10 / 11 Pro Activation Guide",
    href: "/guides/windows-activation",
    desc: "Activate your Windows 10 or 11 Pro license key using Settings, Command Prompt, or Phone activation. All three methods covered with screenshots.",
    time: "5 min read",
    related: "Windows 11 Pro",
    steps: 5,
  },
  {
    icon: "📄",
    title: "MS Office 2021 / 2024 Installation Guide",
    href: "/guides/office-installation",
    desc: "Download, install, and activate Office 2021 or 2024 Professional Plus on Windows. Fresh install, upgrade, and Command Line methods included.",
    time: "8 min read",
    related: "Office 2024 Pro Plus",
    steps: 5,
  },
  {
    icon: "☁️",
    title: "Office 365 / Microsoft 365 Activation Guide",
    href: "/guides/office-365",
    desc: "Redeem your Office 365 subscription key on your Microsoft account and install Office apps. Also covers extending an existing subscription.",
    time: "5 min read",
    related: "Office 365 Personal",
    steps: 6,
  },
  {
    icon: "🍎",
    title: "Office 2021 Home & Business for Mac Guide",
    href: "/guides/office-mac",
    desc: "Activate Office 2021 Home & Business on your Mac via Microsoft account redemption and Mac App Store installation. Covers M1/M2 Macs too.",
    time: "5 min read",
    related: "Office 2021 for Mac",
    steps: 6,
  },
  {
    icon: "🛡️",
    title: "Antivirus Activation Guide",
    href: "/guides/antivirus-setup",
    desc: "Activate Kaspersky, Quick Heal, Norton, McAfee, and ESET antivirus license keys. Brand-specific steps for all major antivirus products.",
    time: "6 min read",
    related: "Kaspersky Total Security",
    steps: 4,
  },
];

const TIPS = [
  { icon: "📧", title: "Check your email first", desc: "Your license key is in the order confirmation email. Check spam/junk if not found." },
  { icon: "💻", title: "Have admin rights", desc: "Make sure you're logged in as an Administrator on your PC before starting activation." },
  { icon: "🌐", title: "Stable internet", desc: "Online activation needs a stable internet connection. Use phone activation if offline." },
  { icon: "🔑", title: "Copy the key carefully", desc: "Copy and paste the key to avoid typos. Watch out for 0 vs O and 1 vs I." },
];

export default function GuidesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero py-12 sm:py-16">
        <div className="container-site text-center">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center justify-center gap-1 text-sm text-blue-200">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">Activation Guides</li>
            </ol>
          </nav>
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-accent" aria-hidden="true" />
            <h1 className="font-display text-4xl font-extrabold text-white">
              Activation Guides
            </h1>
          </div>
          <p className="text-blue-200 max-w-xl mx-auto text-lg">
            Free step-by-step guides to activate your software license keys in minutes.
            All methods covered — online, command line, and phone activation.
          </p>
        </div>
      </section>

      {/* Quick tips strip */}
      <section className="bg-white border-b border-gray-100 py-6" aria-label="Quick tips">
        <div className="container-site">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TIPS.map(({ icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0" aria-hidden="true">{icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{title}</p>
                  <p className="text-gray-400 text-xs leading-relaxed mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides grid */}
      <section className="section bg-gray-50" aria-labelledby="guides-heading">
        <div className="container-site">
          <h2 id="guides-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950 mb-8 text-center">
            All Activation Guides
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="card-hover p-6 flex flex-col group"
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <span className="text-4xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200" aria-hidden="true">
                    {guide.icon}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-gray-900 group-hover:text-brand-700 transition-colors text-sm leading-snug">
                      {guide.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        {guide.time}
                      </span>
                      <span className="text-xs text-gray-300">·</span>
                      <span className="text-xs text-gray-400">{guide.steps} steps</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
                  {guide.desc}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400">Related: {guide.related}</span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:text-brand-800 transition-colors">
                    Read Guide <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Need more help CTA */}
      <section className="section bg-white" aria-labelledby="help-heading">
        <div className="container-site text-center max-w-2xl">
          <h2 id="help-heading" className="font-display text-2xl font-extrabold text-brand-950 mb-3">
            Still need help?
          </h2>
          <p className="text-gray-500 mb-8">
            Our expert support team is available 24/7. Contact us and we&apos;ll walk you through
            the activation step by step — completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">
              📧 Contact Support
            </Link>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-base px-8 py-4 text-green-600 border-green-200 hover:bg-green-50"
            >
              💬 WhatsApp Support
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
