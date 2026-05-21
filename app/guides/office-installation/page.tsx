// app/guides/office-installation/page.tsx
import type { Metadata } from "next";
import ActivationGuideLayout from "@/components/guides/ActivationGuideLayout";
import { FAQSchema } from "@/components/seo/SchemaRenderer";
import { absoluteUrl } from "@/lib/utils";
import type { GuideData } from "@/components/guides/ActivationGuideLayout";

export const metadata: Metadata = {
  title: "Office 2021/2024 Pro Plus Installation & Activation Guide | DigiWorld4U",
  description:
    "Complete guide to download, install, and activate Microsoft Office 2021 or 2024 Professional Plus using your license key. Fresh install, upgrade, and CMD methods.",
  alternates: { canonical: "/guides/office-installation" },
};

const GUIDE: GuideData = {
  icon: "📄",
  title: "MS Office 2021 / 2024 Pro Plus Installation Guide",
  slug: "office-installation",
  intro:
    "This guide covers all versions: Office 2016, 2019, 2021, and 2024 Professional Plus. Follow Method 1 for a fresh installation, or Method 2 if Office is already installed.",
  warning:
    "⚠️ Uninstall any existing Office version before installing a new one to avoid conflicts. Use the <a href='https://support.microsoft.com/en-us/office/uninstall-office-from-a-pc-9dd49b83-264a-477a-8fcc-2fdf5dbf61d8' target='_blank' class='underline text-yellow-700'>Microsoft Support & Recovery Assistant</a> for a clean removal.",
  methods: [
    {
      id: "fresh",
      label: "📦 Method 1: Fresh Installation",
      steps: [
        { step: 1, title: "Uninstall Existing Office", description: "Go to <strong>Control Panel → Programs → Uninstall a Program</strong>. Uninstall any existing Microsoft Office version completely." },
        { step: 2, title: "Download Office Installer", description: "Visit the <a href='https://www.microsoft.com' target='_blank' class='text-brand-600 underline'>Microsoft official download page</a> or use the link provided in your license email. Download the offline installer." },
        { step: 3, title: "Run the Installer", description: "Double-click the downloaded <code style='background:#eef5ff;padding:2px 6px;border-radius:4px'>.exe</code> file. Click <strong>Install</strong> and wait 10–20 minutes for the installation to complete." },
        { step: 4, title: "Enter Product Key", description: "Launch any Office app (e.g. Word). A prompt will ask for your product key. Enter the 25-character key from your order email." },
        { step: 5, title: "Activate", description: "Click <strong>Activate</strong>. Office connects to Microsoft's servers and activates instantly. You're done — lifetime validity confirmed!", },
      ],
    },
    {
      id: "existing",
      label: "🔄 Method 2: Activate on Existing Install",
      steps: [
        { step: 1, title: "Open an Office App", description: "Launch Word, Excel, or any Office application. If activation is pending, you'll see a yellow activation bar." },
        { step: 2, title: "Go to Account Settings", description: "Click <strong>File → Account</strong>. You'll see the product information and activation status." },
        { step: 3, title: "Change Product Key", description: "Click <strong>\"Change Product Key\"</strong> and enter your 25-character license key from the email." },
        { step: 4, title: "Activate", description: "Click <strong>Activate</strong>. If online activation fails, Office will offer phone activation as an alternative." },
      ],
    },
    {
      id: "cmd",
      label: "💻 Method 3: Command Line Activation",
      steps: [
        { step: 1, title: "Open CMD as Admin", description: "Search for <strong>cmd</strong> in Start, right-click, select <strong>Run as Administrator</strong>." },
        { step: 2, title: "Navigate to Office Folder", description: "For Office 2021/2024 (64-bit):", code: 'cd "C:\\Program Files\\Microsoft Office\\Office16"' },
        { step: 3, title: "Install the Key", description: "Replace XXXXX with your actual key:", code: "cscript ospp.vbs /inpkey:XXXXX-XXXXX-XXXXX-XXXXX-XXXXX" },
        { step: 4, title: "Activate", description: "Run activation:", code: "cscript ospp.vbs /act", warning: 'Should return: "Product activation successful."' },
        { step: 5, title: "Check Status", description: "Verify the license:", code: 'cscript ospp.vbs /dstatus' },
      ],
    },
  ],
  faqs: [
    { q: "Which Office version does my key activate?", a: "The key is specific to the version you purchased. An Office 2024 key only activates Office 2024, not 2021 or 2019." },
    { q: "Can I install Office on multiple PCs?", a: "Unless stated as multi-device, each key activates 1 PC. For multiple PCs, purchase individual licenses or a volume pack." },
    { q: "Activation says 'Product Key Blocked'. What to do?", a: "Contact our support with your Order ID. We'll investigate and provide a replacement key within 1–2 hours." },
    { q: "Does Office 2024 require internet after activation?", a: "No. Office 2024 is a perpetual license — once activated, it works offline forever. No subscription required." },
    { q: "Can I get Office 2024 on Mac with this key?", a: "Windows keys are for Windows only. For Mac, you need the specific 'Office for Mac' license. We sell both — check the product description carefully." },
  ],
  relatedProduct: {
    name: "Office 2024 Professional Plus Lifetime Key",
    href: "/product/office-2024-professional-plus-lifetime-ltsc-license-key",
  },
};

const RELATED = [
  { icon: "🪟", title: "Windows 10/11 Activation Guide", href: "/guides/windows-activation" },
  { icon: "☁️", title: "Office 365 Activation Guide", href: "/guides/office-365" },
  { icon: "🍎", title: "Office for Mac Guide", href: "/guides/office-mac" },
];

export default function OfficeInstallationGuide() {
  return (
    <>
      <FAQSchema faqs={GUIDE.faqs} />
      <ActivationGuideLayout guide={GUIDE} related={RELATED} />
    </>
  );
}
