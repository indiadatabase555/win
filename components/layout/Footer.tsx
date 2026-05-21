// components/layout/Footer.tsx
import React from "react";
import Link from "next/link";
import { Mail, Phone, Shield, Zap, CheckCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/products";

const FOOTER_LINKS = {
  products: [
    { label: "Windows Licenses", href: "/product-category/windows" },
    { label: "MS Office Licenses", href: "/product-category/office" },
    { label: "Antivirus Software", href: "/product-category/antivirus" },
    { label: "Adobe Licenses", href: "/product-category/adobe" },
    { label: "Autodesk Licenses", href: "/product-category/autodesk" },
    { label: "Windows Server", href: "/product-category/server" },
    { label: "Combo Offers", href: "/product-category/combo" },
  ],
  guides: [
    { label: "Windows Activation Guide", href: "/guides/windows-activation" },
    { label: "Office Installation Guide", href: "/guides/office-installation" },
    { label: "Office 365 Activation", href: "/guides/office-365" },
    { label: "Office for Mac Guide", href: "/guides/office-mac" },
    { label: "Antivirus Setup Guide", href: "/guides/antivirus-setup" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Support", href: "/contact" },
    { label: "My Account", href: "/account" },
    { label: "Track Order", href: "/account/orders" },
    { label: "Bulk / Enterprise", href: "/contact?type=bulk" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Returns & Refunds", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const TRUST_BADGES = [
  { icon: Shield, text: "100% Genuine Licenses", sub: "Verified authentic keys" },
  { icon: Zap, text: "Instant Delivery", sub: "Email within 2–15 mins" },
  { icon: CheckCircle, text: "Free Support", sub: "Activation help included" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-blue-100" role="contentinfo">
      {/* Trust strip */}
      <div className="border-b border-brand-800">
        <div className="container-site py-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {TRUST_BADGES.map(({ icon: Icon, text, sub }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-700/50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-brand-300" />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{text}</p>
                  <p className="text-xs text-blue-300">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-site py-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
                <span className="text-white font-display font-bold text-base">D</span>
              </div>
              <span className="font-display font-extrabold text-xl text-white">
                DigiWorld<span className="text-brand-400">4U</span>
              </span>
            </Link>
            <p className="text-sm text-blue-200 leading-relaxed mb-4">
              India&apos;s trusted digital software license store. Genuine keys for Windows, Office, Antivirus &amp; more.
            </p>
            <div className="space-y-2">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                className="flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Products
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Guides
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.guides.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Company
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Legal
            </h3>
            <ul className="space-y-2.5 mb-6">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Payment badges */}
            <div>
              <p className="text-xs text-blue-400 mb-2 uppercase tracking-wide">Accepted Payments</p>
              <div className="flex flex-wrap gap-1.5">
                {["UPI", "Visa", "MC", "RuPay", "Net Banking"].map((pm) => (
                  <span
                    key={pm}
                    className="text-xs bg-brand-800/60 text-blue-200 px-2 py-1 rounded-md font-medium"
                  >
                    {pm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-blue-300">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved. All trademarks belong to their respective owners.
          </p>
          <div className="flex items-center gap-2 text-xs text-blue-300">
            <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
