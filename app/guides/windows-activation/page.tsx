// app/guides/windows-activation/page.tsx
import type { Metadata } from "next";
import ActivationGuideLayout from "@/components/guides/ActivationGuideLayout";
import { FAQSchema } from "@/components/seo/SchemaRenderer";
import { absoluteUrl } from "@/lib/utils";
import type { GuideData } from "@/components/guides/ActivationGuideLayout";

export const metadata: Metadata = {
  title: "Windows 10/11 Pro Activation Guide – Step by Step | DigiWorld4U",
  description:
    "Complete step-by-step guide to activate Windows 10 or Windows 11 Pro using your license key. Online, CMD, and phone activation methods covered.",
  alternates: { canonical: "/guides/windows-activation" },
  openGraph: {
    title: "How to Activate Windows 10/11 Pro License Key | DigiWorld4U",
    description: "Step-by-step Windows 10/11 Pro activation guide. Online, CMD & phone methods.",
    url: absoluteUrl("/guides/windows-activation"),
    images: [{ url: absoluteUrl("/images/og-default.webp"), width: 1200, height: 630 }],
  },
};

const GUIDE: GuideData = {
  icon: "🪟",
  title: "Windows 10 / 11 Pro Activation Guide",
  slug: "windows-activation",
  intro:
    "Follow these steps to activate your genuine Windows 10 or Windows 11 Pro license key. The process takes under 5 minutes with an internet connection. Three methods covered — choose the one that suits you.",
  methods: [
    {
      id: "online",
      label: "⚡ Method 1: Settings Activation (Recommended)",
      steps: [
        {
          step: 1, title: "Open Activation Settings",
          description: "Click <strong>Start Menu</strong> → <strong>Settings (⚙️)</strong> → <strong>System</strong> → <strong>Activation</strong>.",
        },
        {
          step: 2, title: "Change Product Key",
          description: 'Click <strong>"Change product key"</strong>. A dialog box will appear prompting for your key.',
        },
        {
          step: 3, title: "Enter Your 25-Character Key",
          description: 'Type the key from your order email exactly as shown: <code style="background:#eef5ff;padding:2px 6px;border-radius:4px;font-size:0.85em">XXXXX-XXXXX-XXXXX-XXXXX-XXXXX</code>',
        },
        {
          step: 4, title: "Activate Online",
          description: "Click <strong>Next</strong> then <strong>Activate</strong>. Ensure your PC has an active internet connection.",
        },
        {
          step: 5, title: "Activation Complete!",
          description: 'You will see <em>"Windows is activated with a digital license"</em>. Your copy is now fully genuine with <strong>lifetime validity</strong>.',
        },
      ],
    },
    {
      id: "cmd",
      label: "💻 Method 2: Command Prompt (Silent)",
      steps: [
        {
          step: 1, title: "Open CMD as Administrator",
          description: "Press <strong>Win + X</strong> → click <strong>Windows Terminal (Admin)</strong> or search <em>cmd</em> → right-click → Run as Administrator.",
        },
        {
          step: 2, title: "Install the Key",
          description: "Type the command below and press Enter (replace XXXXX with your actual key):",
          code: "slmgr /ipk XXXXX-XXXXX-XXXXX-XXXXX-XXXXX",
        },
        {
          step: 3, title: "Activate Online",
          description: "Run the activation command:",
          code: "slmgr /ato",
        },
        {
          step: 4, title: "Verify Activation",
          description: "Check your activation status:",
          code: "slmgr /xpr",
          warning: "Should display: 'The machine is permanently activated.' If not, run slmgr /ato again after 30 seconds.",
        },
      ],
    },
    {
      id: "phone",
      label: "📞 Method 3: Phone Activation (Offline)",
      steps: [
        {
          step: 1, title: "Open Phone Activation",
          description: "Press <strong>Win + R</strong>, type the command and press Enter:",
          code: "slui 4",
        },
        {
          step: 2, title: "Select Your Country",
          description: "Choose <strong>India</strong> from the country dropdown list.",
        },
        {
          step: 3, title: "Call Microsoft",
          description: "Call the toll-free Microsoft activation number displayed on screen. An automated system will guide you.",
        },
        {
          step: 4, title: "Enter Confirmation ID",
          description: "Read out the Installation ID shown on screen. The system provides a Confirmation ID. Enter it in the wizard and click <strong>Activate</strong>.",
        },
      ],
    },
  ],
  faqs: [
    { q: "Why does Windows say my key is already used?", a: "The key may have been activated on another PC. Contact our support immediately — we will verify and provide a replacement at no charge within 2 hours." },
    { q: "Can I use the same key after reinstalling Windows?", a: "Yes. If you reinstall on the same hardware, Windows will reactivate automatically via a digital license. If hardware changes significantly, use phone activation." },
    { q: "Do I need an internet connection to activate?", a: "For online activation (Methods 1 & 2), yes. For phone activation (Method 3), no internet is required." },
    { q: "What is a digital license vs product key?", a: "After online activation, Windows stores a digital license tied to your hardware. You may see 'activated with a digital license' — this is correct and fully genuine." },
    { q: "My key shows 'invalid key'. What should I do?", a: "Double-check there are no typos (O vs 0, I vs 1). If correct and still failing, contact our support with your Order ID. We'll resolve within 2 hours." },
  ],
  relatedProduct: {
    name: "Windows 11 Pro License Key – Lifetime",
    href: "/product/windows-11-pro-license-oem-key",
  },
};

const RELATED = [
  { icon: "📄", title: "MS Office Installation Guide", href: "/guides/office-installation" },
  { icon: "☁️", title: "Office 365 Activation Guide", href: "/guides/office-365" },
  { icon: "🛡️", title: "Antivirus Setup Guide", href: "/guides/antivirus-setup" },
];

export default function WindowsActivationGuide() {
  return (
    <>
      <FAQSchema faqs={GUIDE.faqs} />
      <ActivationGuideLayout guide={GUIDE} related={RELATED} />
    </>
  );
}
