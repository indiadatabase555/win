// app/shipping/page.tsx
import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shipping Policy | DigiWorld4U",
  description: "DigiWorld4U Shipping Policy. All software licenses are delivered digitally via email within 2–15 minutes. No physical shipping for digital products.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <LegalPageLayout
      title="Shipping Policy"
      lastUpdated="January 1, 2025"
      breadcrumb="Shipping Policy"
      intro="DigiWorld4U sells exclusively digital software license keys. There is no physical shipping involved for digital products — all keys are delivered electronically to your registered email address."
      sections={[
        {
          heading: "Delivery Method",
          content: <p>All license keys are delivered via <strong>email</strong> to the address you provide at checkout. No physical item is shipped for digital products. You will receive your license key, activation instructions, and a link to our activation guide in the same email.</p>,
        },
        {
          heading: "Delivery Time",
          content: (
            <ul className="space-y-2">
              {[
                { label: "Standard", val: "2–15 minutes after successful payment confirmation." },
                { label: "Maximum", val: "If there is a payment verification delay (e.g. bank transfers), delivery may take up to 2 hours. This is rare." },
                { label: "If not received", val: "Always check your spam/junk folder. If still not received after 2 hours, contact us immediately." },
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
          heading: "Delivery Email",
          content: (
            <>
              <p>License key emails are sent from: <strong className="font-mono">noreply@digiworld4u.in</strong></p>
              <p className="mt-2">Please add this to your whitelist/safe senders to avoid spam filtering. The email contains:</p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "Your license key (25-character alphanumeric code)",
                  "Step-by-step activation instructions",
                  "A link to the relevant activation guide on our website",
                  "Our support contact details",
                ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-brand-500">◆</span>{item}</li>)}
              </ul>
            </>
          ),
        },
        {
          heading: "Incorrect Email Address",
          content: <p>If you entered an incorrect email address at checkout, contact us <strong>immediately</strong> at <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a> with your Order ID. We will re-send the license key to the correct address once identity is verified.</p>,
        },
        {
          heading: "Physical Products (Box Pack / DVD)",
          content: (
            <>
              <p>Some products in our catalog are listed as <strong>Box Pack</strong> or <strong>DVD</strong> — these are physical products that require shipping.</p>
              <ul className="mt-2 space-y-1.5">
                {[
                  "Delivery time: 3–7 business days via registered courier (India only).",
                  "Shipping charge: As displayed on the product page at checkout.",
                  "Tracking number: Provided via email within 24 hours of dispatch.",
                  "Currently shipping within India only for physical products.",
                ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-brand-500">◆</span>{item}</li>)}
              </ul>
            </>
          ),
        },
        {
          heading: "Contact",
          content: <p>For delivery issues: <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-600 hover:underline">{SITE_CONFIG.email}</a> | WhatsApp: <a href={`https://wa.me/${SITE_CONFIG.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">{SITE_CONFIG.phone}</a></p>,
        },
      ]}
    />
  );
}
