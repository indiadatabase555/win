// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/products";

export const metadata: Metadata = {
  title: "Privacy Policy | DigiWorld4U",
  description:
    "DigiWorld4U Privacy Policy — how we collect, use, and protect your personal information when you use our software license store.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="January 1, 2025"
      breadcrumb="Privacy Policy"
      intro={`${SITE_CONFIG.name} ("we", "our", "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit digiworld4u.in and make purchases.`}
      sections={[
        {
          heading: "Information We Collect",
          content: (
            <ul className="space-y-2 list-none">
              {[
                { label: "Personal Information", val: "Name, email address, phone number (provided during checkout or contact forms)." },
                { label: "Order Information", val: "Products purchased, payment method, transaction IDs (we do not store card numbers)." },
                { label: "Technical Data", val: "IP address, browser type, device information, pages visited, and referral source — collected via cookies and analytics tools." },
              ].map(({ label, val }) => (
                <li key={label} className="flex items-start gap-2">
                  <span className="font-semibold text-gray-700 flex-shrink-0">• {label}:</span>
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          ),
        },
        {
          heading: "How We Use Your Information",
          content: (
            <ul className="space-y-1.5">
              {[
                "To process orders and deliver license keys to your registered email.",
                "To provide customer support and respond to inquiries.",
                "To send transactional emails (order confirmations, activation guides).",
                "To improve our website and product catalog based on usage patterns.",
                "To send promotional emails only if you have opted in (you may unsubscribe at any time).",
              ].map((item) => <li key={item} className="flex items-start gap-2"><span className="text-brand-500">◆</span>{item}</li>)}
            </ul>
          ),
        },
        {
          heading: "Cookies",
          content: <p>We use essential cookies to maintain your shopping cart session and preferences. Analytics cookies (Google Analytics) help us understand how visitors use our site. You may disable non-essential cookies in your browser settings; however, this may affect certain site functionalities.</p>,
        },
        {
          heading: "Third-Party Services",
          content: <p>We use trusted third-party services for payment processing (Razorpay), analytics (Google Analytics), and email delivery. These services have their own privacy policies. <strong>We do not sell your personal data to third parties.</strong></p>,
        },
        {
          heading: "Data Retention",
          content: <p>Order and customer data is retained for up to 3 years for legal and accounting purposes. You may request deletion of your personal data by contacting us at <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a>.</p>,
        },
        {
          heading: "Security",
          content: <p>Our website uses SSL/TLS encryption. Payments are processed through PCI-DSS compliant gateways. We never store your card numbers or CVV details on our servers.</p>,
        },
        {
          heading: "Your Rights",
          content: <p>You have the right to access, correct, or request deletion of your personal data. Contact us at <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a> for any data-related requests. We respond within 30 days.</p>,
        },
        {
          heading: "Changes to This Policy",
          content: <p>We may update this policy periodically. The updated version will always be posted on this page with a revised date. Continued use of our website after changes constitutes acceptance of the updated policy.</p>,
        },
        {
          heading: "Contact",
          content: <p>For privacy-related queries: <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a></p>,
        },
      ]}
    />
  );
}
