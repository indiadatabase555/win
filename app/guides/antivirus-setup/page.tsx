// app/guides/antivirus-setup/page.tsx
import type { Metadata } from "next";
import ActivationGuideLayout from "@/components/guides/ActivationGuideLayout";
import { FAQSchema } from "@/components/seo/SchemaRenderer";
import type { GuideData } from "@/components/guides/ActivationGuideLayout";

export const metadata: Metadata = {
  title: "Antivirus Activation Guide – Kaspersky, Quick Heal, Norton | DigiWorld4U",
  description:
    "Step-by-step antivirus activation guides for Kaspersky, Quick Heal, Norton, McAfee, ESET, and more. Activate your antivirus license key in minutes.",
  alternates: { canonical: "/guides/antivirus-setup" },
};

const GUIDE: GuideData = {
  icon: "🛡️",
  title: "Antivirus Activation Guide",
  slug: "antivirus-setup",
  intro:
    "Activate your antivirus license key using this universal guide. Steps are similar across all major brands — Kaspersky, Quick Heal, Norton, McAfee, and ESET. Brand-specific notes are included where needed.",
  methods: [
    {
      id: "kaspersky",
      label: "🟢 Kaspersky Activation",
      steps: [
        { step: 1, title: "Download Kaspersky", description: "Download your Kaspersky product from <a href='https://www.kaspersky.com' target='_blank' class='text-brand-600 underline'>kaspersky.com</a> or use the download link in your order email." },
        { step: 2, title: "Install", description: "Run the downloaded installer. Accept the license agreement and complete installation. Restart if prompted." },
        { step: 3, title: "Enter Activation Code", description: 'Open Kaspersky and click <strong>"Enter activation code"</strong>. Enter the code from your order email (format: XXXXX-XXXXX-XXXXX-XXXXX).' },
        { step: 4, title: "Activate Online", description: "Click <strong>Activate</strong>. Kaspersky connects to activation servers online. Your subscription is now active and protection begins immediately.", warning: "If activation fails, check your internet connection and try again. Contact our support if the issue persists." },
      ],
    },
    {
      id: "quickheal",
      label: "🔴 Quick Heal Activation",
      steps: [
        { step: 1, title: "Download Quick Heal", description: "Download from <a href='https://www.quickheal.com' target='_blank' class='text-brand-600 underline'>quickheal.com</a> or use our provided download link." },
        { step: 2, title: "Install", description: "Run the installer and follow the setup wizard. Restart your computer when prompted." },
        { step: 3, title: "Enter Product Key", description: "Open Quick Heal Security. Click <strong>Register</strong> or <strong>Enter Product Key</strong>. Enter your 20-character key." },
        { step: 4, title: "Register Online", description: "Click <strong>Register Now</strong>. Quick Heal activates online instantly. Your subscription validity starts from today." },
      ],
    },
    {
      id: "norton",
      label: "🟡 Norton Activation",
      steps: [
        { step: 1, title: "Go to norton.com/setup", description: 'Visit <a href="https://norton.com/setup" target="_blank" class="text-brand-600 underline font-semibold">norton.com/setup</a> and sign in to your Norton account (or create one free).' },
        { step: 2, title: "Enter Product Key", description: "Enter the 25-character Norton product key from your order email and click <strong>Next</strong>." },
        { step: 3, title: "Download & Install", description: "Follow the on-screen instructions to download and install Norton on your device." },
        { step: 4, title: "Activation Complete", description: "Norton will activate automatically after installation. Your subscription is now active." },
      ],
    },
    {
      id: "mcafee",
      label: "🔵 McAfee Activation",
      steps: [
        { step: 1, title: "Go to mcafee.com/activate", description: 'Visit <a href="https://mcafee.com/activate" target="_blank" class="text-brand-600 underline font-semibold">mcafee.com/activate</a> and sign in or create a McAfee account.' },
        { step: 2, title: "Enter Activation Code", description: "Enter the 25-character activation code from your order email." },
        { step: 3, title: "Download & Install", description: "Follow the prompts to download and install McAfee. Installation takes 5–10 minutes." },
        { step: 4, title: "Activation Complete", description: "McAfee activates automatically. Your subscription validity and device protection are now active." },
      ],
    },
  ],
  faqs: [
    { q: "My antivirus key says 'already used'. What should I do?", a: "Contact our support with your Order ID. We verify all keys before delivery, but in rare cases an issue occurs. We'll provide a replacement within 2 hours at no charge." },
    { q: "Can I use a 1-user key on multiple devices?", a: "No. A 1-user/1-device key activates on exactly 1 PC. For multiple devices, purchase multi-device or multi-user licenses." },
    { q: "Can I transfer my antivirus to a new PC?", a: "Most antivirus software allows transfer to a new device after deactivating from the old one. Uninstall from the old PC first, then activate on the new one." },
    { q: "How do I renew when my subscription expires?", a: "Simply purchase a new license key from DigiWorld4U and enter it in your antivirus software before or after expiry. Your existing settings and data will be preserved." },
    { q: "Do I need to uninstall Windows Defender?", a: "No. When you install a third-party antivirus, Windows Defender (Windows Security) automatically disables itself to avoid conflicts. It re-enables if you uninstall the antivirus." },
  ],
  relatedProduct: {
    name: "Kaspersky Total Security 1 User 1 Year",
    href: "/product/kaspersky-total-security-1-user-1-year",
  },
};

const RELATED = [
  { icon: "🪟", title: "Windows 10/11 Activation Guide", href: "/guides/windows-activation" },
  { icon: "📄", title: "Office 2021/2024 Installation Guide", href: "/guides/office-installation" },
  { icon: "☁️", title: "Office 365 Activation Guide", href: "/guides/office-365" },
];

export default function AntivirusSetupGuide() {
  return (
    <>
      <FAQSchema faqs={GUIDE.faqs} />
      <ActivationGuideLayout guide={GUIDE} related={RELATED} />
    </>
  );
}
