// app/guides/office-365/page.tsx
import type { Metadata } from "next";
import ActivationGuideLayout from "@/components/guides/ActivationGuideLayout";
import { FAQSchema } from "@/components/seo/SchemaRenderer";
import type { GuideData } from "@/components/guides/ActivationGuideLayout";

export const metadata: Metadata = {
  title: "Office 365 / Microsoft 365 Activation Guide | DigiWorld4U",
  description:
    "Step-by-step guide to activate your Microsoft 365 / Office 365 subscription on your own account. Redeem key, install apps, and extend your subscription.",
  alternates: { canonical: "/guides/office-365" },
};

const GUIDE: GuideData = {
  icon: "☁️",
  title: "Office 365 / Microsoft 365 Activation Guide",
  slug: "office-365",
  intro:
    "Office 365 (now Microsoft 365) is a subscription-based product. Your key redeems 1 year of Microsoft 365 Personal or Family on your own Microsoft account. Follow these steps to activate and install.",
  warning:
    "⚠️ Office 365 keys are redeemed once per Microsoft account. Make sure you are signed into the correct Microsoft account before redeeming your key.",
  methods: [
    {
      id: "redeem",
      label: "🌐 Redeem & Activate on Microsoft Account",
      steps: [
        { step: 1, title: "Go to Redemption Page", description: "Open your browser and navigate to the official Microsoft redemption page: <a href='https://microsoft.com/redeem' target='_blank' class='text-brand-600 underline font-semibold'>microsoft.com/redeem</a>" },
        { step: 2, title: "Sign In to Your Microsoft Account", description: "Log in with your personal Microsoft account (Outlook, Hotmail, or Live email). <strong>Create a free account</strong> at outlook.com if you don't have one." },
        { step: 3, title: "Enter Your Product Key", description: "Enter the 25-character product key exactly as shown in your order email. Click <strong>Next</strong>." },
        { step: 4, title: "Confirm & Redeem", description: "Review the subscription details (duration, apps included) and click <strong>Redeem</strong>. Your Microsoft 365 subscription is now active." },
        { step: 5, title: "Install Office Apps", description: "Go to <a href='https://office.com' target='_blank' class='text-brand-600 underline'>office.com</a>, sign in, and click <strong>\"Install Office\"</strong> to download the installer." },
        { step: 6, title: "Sign In to Office Apps", description: "Open any installed Office app (Word, Excel, etc.) and sign in with the same Microsoft account. Apps will activate automatically." },
      ],
    },
    {
      id: "extend",
      label: "🔄 Extend an Existing Subscription",
      steps: [
        { step: 1, title: "Sign In to Account Services", description: "Go to <a href='https://account.microsoft.com/services' target='_blank' class='text-brand-600 underline'>account.microsoft.com/services</a> and sign in." },
        { step: 2, title: "Find Your Subscription", description: "Locate your Microsoft 365 subscription under <strong>Services & subscriptions</strong>." },
        { step: 3, title: "Add Time", description: "Click <strong>\"Extend\"</strong> or <strong>\"Add time\"</strong> to your subscription." },
        { step: 4, title: "Enter New Key", description: "Enter the 25-character key from your order email to add 1 more year to your existing subscription." },
        { step: 5, title: "Confirm Extension", description: "Your subscription is extended. You can continue using Office apps without any interruption." },
      ],
    },
  ],
  faqs: [
    { q: "What is the difference between Office 365 and Office 2021/2024?", a: "Office 365 (Microsoft 365) is subscription-based — it renews annually and always includes the latest version plus cloud features. Office 2021/2024 is a one-time purchase with lifetime validity but no annual updates." },
    { q: "How do I check how many days are left on my subscription?", a: "Go to account.microsoft.com/services. Your Microsoft 365 subscription status, expiry date, and remaining time are clearly shown." },
    { q: "Can I use Office 365 on multiple devices?", a: "Microsoft 365 Personal: unlimited devices installed, active on up to 5 simultaneously. Microsoft 365 Family: up to 6 users, 5 devices each." },
    { q: "What happens when my subscription expires?", a: "Office apps enter read-only mode — you can view files but not edit them. Renew by purchasing another Office 365 key from DigiWorld4U." },
    { q: "Can I redeem the key on a different account later?", a: "No. Once redeemed, the key is permanently linked to the Microsoft account used. Always use the account you intend to keep long-term." },
  ],
  relatedProduct: {
    name: "Office 365 Personal 1 Year + 1TB OneDrive",
    href: "/product/microsoft-office-365-latest-with-1tb-secure-onedrive-storage",
  },
};

const RELATED = [
  { icon: "📄", title: "Office 2021/2024 Installation Guide", href: "/guides/office-installation" },
  { icon: "🪟", title: "Windows 10/11 Activation Guide", href: "/guides/windows-activation" },
  { icon: "🍎", title: "Office for Mac Guide", href: "/guides/office-mac" },
];

export default function Office365Guide() {
  return (
    <>
      <FAQSchema faqs={GUIDE.faqs} />
      <ActivationGuideLayout guide={GUIDE} related={RELATED} />
    </>
  );
}
