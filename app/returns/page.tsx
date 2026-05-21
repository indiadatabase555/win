// app/returns/page.tsx
import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/products";

export const metadata: Metadata = {
  title: "Returns & Refund Policy | DigiWorld4U",
  description: "DigiWorld4U Returns and Refund Policy for digital software licenses. Learn about key replacements, refund eligibility, and how to request a refund.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <LegalPageLayout
      title="Returns & Refund Policy"
      lastUpdated="January 1, 2025"
      breadcrumb="Returns & Refunds"
      intro="We stand behind every product we sell. This policy explains when you are eligible for a replacement or refund on your digital license purchase from DigiWorld4U."
      sections={[
        {
          heading: "Free Key Replacement",
          content: (
            <>
              <p>We offer a <strong>free key replacement</strong> in the following situations:</p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "The license key you received is invalid or already used.",
                  "The key does not match the product you ordered.",
                  "The key fails to activate even after following our activation guide and receiving support assistance.",
                ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-green-500 flex-shrink-0">✔</span>{item}</li>)}
              </ul>
              <p className="mt-3">To request a replacement, email us at <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a> within <strong>7 days</strong> of purchase with your Order ID, the key received, and a screenshot of the error.</p>
            </>
          ),
        },
        {
          heading: "Refund Eligibility",
          content: (
            <>
              <p>Refunds are available in the following cases:</p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "The key is completely non-functional and we are unable to provide a working replacement.",
                  "You were charged but did not receive your license key after 24 hours.",
                  "Duplicate payment was made for the same order.",
                ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-green-500 flex-shrink-0">✔</span>{item}</li>)}
              </ul>
            </>
          ),
        },
        {
          heading: "Non-Refundable Situations",
          content: (
            <ul className="space-y-1.5">
              {[
                "License keys that have been successfully activated cannot be refunded.",
                "Purchases where the customer provided an incorrect email address and the key was not received.",
                "Requests made after 7 days of purchase.",
                "Incompatibility with customer's device (please verify system requirements before purchasing).",
                "Change of mind after activation.",
              ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-red-400 flex-shrink-0">✗</span>{item}</li>)}
            </ul>
          ),
        },
        {
          heading: "Refund Processing",
          content: <p>Approved refunds are processed within <strong>5–7 business days</strong> to the original payment method. UPI and wallet refunds may be faster (1–3 business days).</p>,
        },
        {
          heading: "How to Request a Refund",
          content: (
            <ol className="space-y-2">
              {[
                `Email ${SITE_CONFIG.email} or use our Contact form.`,
                "Include your Order ID, product name, and reason for the refund request.",
                "Our team will review and respond within 24 hours.",
                "If approved, the refund will be initiated to your original payment method.",
              ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="w-6 h-6 bg-brand-100 text-brand-700 rounded-full text-xs flex items-center justify-center font-bold flex-shrink-0">{i+1}</span>{item}</li>)}
            </ol>
          ),
        },
        {
          heading: "Contact",
          content: <p>For return/refund queries: <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a> | WhatsApp: <a href={`https://wa.me/${SITE_CONFIG.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">{SITE_CONFIG.phone}</a></p>,
        },
      ]}
    />
  );
}
