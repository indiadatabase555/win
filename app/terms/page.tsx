// app/terms/page.tsx
import type { Metadata } from "next";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/products";

export const metadata: Metadata = {
  title: "Terms & Conditions | DigiWorld4U",
  description: "Read DigiWorld4U Terms and Conditions. License purchase terms, acceptable use, order terms, and legal information for software license purchases.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      lastUpdated="January 1, 2025"
      breadcrumb="Terms & Conditions"
      intro="By placing an order on DigiWorld4U, you agree to the following Terms and Conditions. Please read them carefully before purchasing any software license keys from our store."
      sections={[
        {
          heading: "Products & Licenses",
          content: (
            <ul className="space-y-2">
              {[
                "All products sold are digital software license keys delivered electronically.",
                "Licenses are for personal or internal business use only unless explicitly stated as multi-user or volume licenses.",
                "Reselling, distributing, or sublicensing keys purchased from DigiWorld4U without prior written authorization is strictly prohibited.",
                "We sell genuine, authentic licenses sourced from authorized distribution channels. All keys are verified before delivery.",
              ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-brand-500 flex-shrink-0">◆</span>{item}</li>)}
            </ul>
          ),
        },
        {
          heading: "Order & Delivery",
          content: (
            <ul className="space-y-2">
              {[
                "License keys are delivered to the registered email address within 2–15 minutes of successful payment.",
                "Always check your spam/junk folder if you do not receive the email promptly.",
                "DigiWorld4U is not liable for delays caused by incorrect email addresses provided at checkout.",
                "For physical products (Box Pack/DVD), delivery takes 3–7 business days via registered courier.",
              ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-brand-500 flex-shrink-0">◆</span>{item}</li>)}
            </ul>
          ),
        },
        {
          heading: "Activation",
          content: (
            <ul className="space-y-2">
              {[
                "It is the buyer's responsibility to ensure the product is compatible with their system before purchase.",
                "We provide activation guides on every product page and offer free activation support.",
                "Keys must be activated on a compatible, eligible device as specified in the product description.",
              ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-brand-500 flex-shrink-0">◆</span>{item}</li>)}
            </ul>
          ),
        },
        {
          heading: "Refunds & Replacements",
          content: <p>Please refer to our <a href="/returns" className="text-brand-600 hover:underline">Returns & Refund Policy</a> for detailed terms on replacements, refunds, and eligibility criteria.</p>,
        },
        {
          heading: "Prohibited Use",
          content: (
            <ul className="space-y-2">
              {[
                "You must not use our platform for fraudulent transactions or unauthorized access.",
                "Chargebacks filed without first contacting our support will result in account termination.",
                "Bulk purchases for resale without prior written authorization from DigiWorld4U are prohibited.",
              ].map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-brand-500 flex-shrink-0">◆</span>{item}</li>)}
            </ul>
          ),
        },
        {
          heading: "Intellectual Property",
          content: <p>All software products are the intellectual property of their respective publishers (Microsoft, Kaspersky, Adobe, Autodesk, etc.). DigiWorld4U does not claim ownership of any software. We are an authorized digital license reseller.</p>,
        },
        {
          heading: "Limitation of Liability",
          content: <p>DigiWorld4U&apos;s liability is limited to the value of the product purchased. We are not liable for any consequential, indirect, or special damages arising from the use or inability to use the software.</p>,
        },
        {
          heading: "Governing Law",
          content: <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in India.</p>,
        },
        {
          heading: "Amendments",
          content: <p>We reserve the right to update these terms at any time. Continued use of the website constitutes acceptance of the revised terms.</p>,
        },
      ]}
    />
  );
}
