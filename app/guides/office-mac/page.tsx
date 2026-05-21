// app/guides/office-mac/page.tsx
import type { Metadata } from "next";
import ActivationGuideLayout from "@/components/guides/ActivationGuideLayout";
import { FAQSchema } from "@/components/seo/SchemaRenderer";
import type { GuideData } from "@/components/guides/ActivationGuideLayout";

export const metadata: Metadata = {
  title: "Office 2021 Home & Business for Mac Activation Guide | DigiWorld4U",
  description:
    "Step-by-step guide to activate Microsoft Office 2021 Home & Business on your Mac. Redeem key, install from App Store, and activate.",
  alternates: { canonical: "/guides/office-mac" },
};

const GUIDE: GuideData = {
  icon: "🍎",
  title: "Office 2021 Home & Business for Mac — Activation Guide",
  slug: "office-mac",
  intro:
    "Microsoft Office 2021 Home & Business for Mac includes Word, Excel, PowerPoint, Outlook, and OneNote. It's a one-time lifetime purchase — no subscription. Follow these steps to redeem and install.",
  warning:
    "⚠️ Office 2021 for Mac requires <strong>macOS Mojave (10.14) or later</strong>. This key cannot be used on Windows — it's Mac-only.",
  methods: [
    {
      id: "mac-activate",
      label: "🍎 Activate Office 2021 on Mac",
      steps: [
        { step: 1, title: "Redeem Your Key", description: "Open Safari or any browser on your Mac and go to: <a href='https://microsoft.com/redeem' target='_blank' class='text-brand-600 underline font-semibold'>microsoft.com/redeem</a>" },
        { step: 2, title: "Sign In to Microsoft Account", description: "Sign in with your Microsoft account (Outlook, Hotmail, or Live). <strong>This account will be permanently linked to your Office license</strong> — use the account you'll keep long-term." },
        { step: 3, title: "Enter Your Product Key", description: "Enter the 25-character key from your order email exactly as shown." },
        { step: 4, title: "Install from the Mac App Store", description: "After redeeming, you'll be directed to the <strong>Mac App Store</strong>. Sign in with your <strong>Apple ID</strong> and install each Office app (Word, Excel, PowerPoint, Outlook, OneNote)." },
        { step: 5, title: "Launch & Activate", description: "Open any Office app. Click <strong>Sign In</strong> and enter the <strong>same Microsoft account</strong> used in Step 2. The apps will activate automatically." },
        { step: 6, title: "Done!", description: "All Office apps are permanently activated with lifetime validity. Verify under <strong>Word menu → About Word</strong> — it should show your account and licensed status." },
      ],
    },
    {
      id: "mac-reinstall",
      label: "🔄 Reinstall on a New Mac",
      steps: [
        { step: 1, title: "Sign In to Account Services", description: "Visit <a href='https://account.microsoft.com/services' target='_blank' class='text-brand-600 underline'>account.microsoft.com/services</a> and sign in with your Microsoft account." },
        { step: 2, title: "Find Your Office License", description: "Locate <strong>Office 2021 Home & Business for Mac</strong> under your products." },
        { step: 3, title: "Reinstall from App Store", description: "Click <strong>Install</strong>. This opens the Mac App Store. The apps will reinstall and reactivate automatically since the license is tied to your Microsoft account — no key needed." },
      ],
    },
  ],
  faqs: [
    { q: "Can I use this Mac key on Windows?", a: "No. Office 2021 Home & Business for Mac is Mac-only. For Windows, you need a separate Windows Office license. We sell both — check the product description." },
    { q: "How many Macs can I install this on?", a: "1 Mac only. The license is tied to a single Microsoft account and machine. For multiple Macs, purchase individual licenses." },
    { q: "Does it include Teams or SharePoint?", a: "No. Home & Business includes Word, Excel, PowerPoint, Outlook, and OneNote only. Teams and SharePoint require a Microsoft 365 subscription." },
    { q: "What macOS versions are supported?", a: "Office 2021 for Mac requires macOS Mojave (10.14) or later. It runs natively on both Intel and Apple Silicon (M1/M2/M3) Macs." },
    { q: "Is this the same as Microsoft 365 for Mac?", a: "No. Office 2021 is a one-time lifetime purchase. Microsoft 365 is an annual subscription with additional cloud features and always-updated apps." },
  ],
  relatedProduct: {
    name: "Office 2021 Home & Business for Mac",
    href: "/product/office-home-business-2024-for-pc-mac-lifetime-license",
  },
};

const RELATED = [
  { icon: "📄", title: "Office 2021/2024 Installation Guide", href: "/guides/office-installation" },
  { icon: "☁️", title: "Office 365 Activation Guide", href: "/guides/office-365" },
  { icon: "🪟", title: "Windows 10/11 Activation Guide", href: "/guides/windows-activation" },
];

export default function OfficeMacGuide() {
  return (
    <>
      <FAQSchema faqs={GUIDE.faqs} />
      <ActivationGuideLayout guide={GUIDE} related={RELATED} />
    </>
  );
}
