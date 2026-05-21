// lib/products.ts — Complete product catalog for DigiWorld4U
import type { Product, ProductReview, CategoryMeta } from "@/types";

export const SITE_CONFIG = {
  name: "DigiWorld4U",
  url: "https://digiworld4u.in",
  tagline: "Genuine Software Licenses at Best Price",
  description:
    "India's trusted digital software license store. 100% genuine keys for Windows, Office, Antivirus, Adobe & Autodesk. Instant email delivery. 50,000+ happy customers.",
  email: "support@digiworld4u.in",
  phone: "+91 99999 99999",
  whatsapp: "919999999999",
  logo: "/images/logo.webp",
  ogImage: "/images/og-default.webp",
  currency: "INR",
  currencySymbol: "₹",
} as const;

export const CATEGORY_META: Record<string, CategoryMeta> = {
  windows: {
    slug: "windows",
    name: "Windows Licenses",
    icon: "🪟",
    description: "Genuine Microsoft Windows 10 & 11 license keys",
    heroDescription:
      "100% genuine Windows 10 & 11 Pro, Home, Enterprise license keys. Lifetime validity, instant email delivery, free activation support.",
    metaTitle: "Windows License Keys – Best Price India | DigiWorld4U",
    metaDescription:
      "Buy genuine Windows 10/11 Pro license keys at the lowest price. Lifetime validity, instant email delivery. 50,000+ customers trusted.",
    color: "blue",
    subCategories: ["Pro", "Home", "Enterprise", "Volume / MAK", "Older"],
  },
  office: {
    slug: "office",
    name: "MS Office Licenses",
    icon: "📄",
    description: "Microsoft Office 2021, 2024, 365 license keys",
    heroDescription:
      "Genuine Microsoft Office 2021/2024 Pro Plus, Home & Business, and Office 365 keys. Lifetime validity. Windows & Mac.",
    metaTitle: "MS Office License Keys – Lowest Price India | DigiWorld4U",
    metaDescription:
      "Buy Office 2021/2024 Pro Plus keys at best price. Lifetime license, instant delivery. Trusted by 50,000+ customers across India.",
    color: "orange",
    subCategories: ["Office 2024", "Office 2021", "Office 365", "Office 2019", "Mac", "Project & Visio"],
  },
  antivirus: {
    slug: "antivirus",
    name: "Antivirus & Security",
    icon: "🛡️",
    description: "Kaspersky, Quick Heal, Norton, McAfee antivirus keys",
    heroDescription:
      "Genuine antivirus license keys from top brands. Kaspersky, Quick Heal, Norton, McAfee, ESET, K7. Protect all your devices.",
    metaTitle: "Antivirus License Keys – Best Price in India | DigiWorld4U",
    metaDescription:
      "Buy Kaspersky, Quick Heal, Norton antivirus keys at lowest price. Instant delivery, genuine licenses. 50,000+ customers trusted.",
    color: "red",
    subCategories: ["Kaspersky", "Quick Heal", "Norton", "McAfee", "ESET", "K7", "Guardian"],
  },
  adobe: {
    slug: "adobe",
    name: "Adobe Licenses",
    icon: "🎨",
    description: "Adobe Acrobat Pro DC lifetime serial keys",
    heroDescription:
      "Genuine Adobe Acrobat Pro DC lifetime serial keys for Windows. Edit, sign, and manage PDFs professionally.",
    metaTitle: "Adobe Acrobat Pro DC License Keys | DigiWorld4U",
    metaDescription:
      "Buy Adobe Acrobat Pro DC lifetime keys at best price in India. Genuine serial keys, instant delivery.",
    color: "red",
    subCategories: ["Acrobat Pro DC"],
  },
  autodesk: {
    slug: "autodesk",
    name: "Autodesk Licenses",
    icon: "📐",
    description: "AutoCAD, Revit, Fusion 360 license keys",
    heroDescription:
      "Genuine Autodesk AutoCAD 2025/2026, Revit, Fusion 360, Maya, Inventor license keys. Annual subscriptions at unbeatable prices.",
    metaTitle: "Autodesk AutoCAD License Keys – Best Price | DigiWorld4U",
    metaDescription:
      "Buy AutoCAD 2025/2026, Revit, Fusion 360 keys at lowest price in India. Instant email delivery, free support.",
    color: "teal",
    subCategories: ["AutoCAD", "Revit", "Fusion 360", "Maya & 3ds Max", "Inventor"],
  },
  server: {
    slug: "server",
    name: "Server & SQL Licenses",
    icon: "🖥️",
    description: "Windows Server 2019/2022/2025 and SQL Server keys",
    heroDescription:
      "Genuine Windows Server 2019, 2022, 2025 Standard & Datacenter, SQL Server 2019–2025 license keys. Enterprise-grade, instant delivery.",
    metaTitle: "Windows Server & SQL Server Keys | DigiWorld4U",
    metaDescription:
      "Buy Windows Server 2025/2022/2019, SQL Server license keys at best price. Genuine, instant delivery. Free support included.",
    color: "slate",
    subCategories: ["Windows Server 2025", "Windows Server 2022", "Windows Server 2019", "SQL Server", "RDS CALs"],
  },
  combo: {
    slug: "combo",
    name: "Combo Offers",
    icon: "🎁",
    description: "Windows + MS Office bundle deals",
    heroDescription:
      "Best value Windows + Office combo packs. Save up to 65% compared to buying individually. Perfect for new PCs and office setups.",
    metaTitle: "Windows + Office Combo Deals – Best Value | DigiWorld4U",
    metaDescription:
      "Buy Windows 11 + Office 2024 combo at lowest price. Save 60%+ with our bundle deals. Instant delivery, genuine keys.",
    color: "yellow",
    subCategories: ["Windows + Office 2024", "Windows + Office 2021", "Windows + Office 2019"],
  },
};

export const PRODUCTS: Product[] = [
  // ─── WINDOWS ──────────────────────────────────────────────────────────────
  {
    id: "win11pro",
    slug: "windows-11-pro-license-oem-key",
    name: "Windows 11 Pro License Key – Lifetime Validity",
    shortName: "Windows 11 Pro",
    category: "windows",
    subCategory: "Pro",
    brand: "Microsoft",
    price: 899,
    mrp: 2499,
    currency: "INR",
    badge: "Best Seller",
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    stockQuantity: 500,
    sku: "WIN11PRO-OEM",
    description:
      "Buy a genuine Windows 11 Pro OEM license key at the best price in India. This 100% authentic Microsoft key activates your PC to the full Windows 11 Professional edition with lifetime validity. Compatible with 32-bit and 64-bit systems. Includes BitLocker, Remote Desktop, Hyper-V, Windows Sandbox, and all Pro-exclusive enterprise features.",
    shortDescription:
      "100% genuine Windows 11 Pro OEM key. Lifetime validity. Instant email delivery.",
    features: [
      "BitLocker Drive Encryption",
      "Remote Desktop Access",
      "Hyper-V Virtual Machine Support",
      "Windows Sandbox for safe app testing",
      "Azure AD & Group Policy management",
      "Windows Hello biometric login",
      "All Windows 11 Home features included",
      "Compatible with 32-bit & 64-bit systems",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Open Activation Settings",
        description:
          "Click Start Menu → Settings → System → Activation.",
      },
      {
        step: 2,
        title: "Change Product Key",
        description:
          'Click "Change product key" and enter the 25-character key from your email.',
      },
      {
        step: 3,
        title: "Activate Online",
        description:
          "Click Next → Activate. Ensure your PC has an active internet connection.",
      },
      {
        step: 4,
        title: "Activation Complete",
        description:
          'You will see "Windows is activated with a digital license." Lifetime validity confirmed!',
      },
      {
        step: 5,
        title: "Phone Activation (if online fails)",
        description: "Run slui 4 in Command Prompt to use phone activation.",
        code: "slui 4",
        warning:
          "If online activation fails, use phone activation. Contact our support team for free help.",
      },
    ],
    systemRequirements: [
      { label: "Processor", value: "1 GHz, 2+ cores, 64-bit compatible" },
      { label: "RAM", value: "4 GB minimum" },
      { label: "Storage", value: "64 GB minimum" },
      { label: "Firmware", value: "UEFI, Secure Boot capable" },
      { label: "TPM", value: "Version 2.0" },
      { label: "Graphics", value: "DirectX 12 compatible / WDDM 2.0+" },
      { label: "Display", value: "720p, 9-inch diagonal or larger" },
    ],
    licenseType: "OEM",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/windows-11-pro-license-key.webp",
        alt: "Windows 11 Pro License Key – Genuine Microsoft OEM Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Windows 11 Pro License Key – Lifetime | DigiWorld4U",
    metaDescription:
      "Buy genuine Windows 11 Pro license key at ₹899. Lifetime validity, instant email delivery, 100% authentic Microsoft OEM key.",
    ogImage: "/images/products/windows-11-pro-license-key.webp",
    relatedProducts: [
      "windows-10-pro-retail-key-online-activation",
      "windows-11-pro-ms-office-2024-pro-plus-lifetime-validity-combo-pack",
      "kaspersky-total-security-1-user-1-year",
    ],
    tags: ["windows", "windows-11", "pro", "microsoft", "license-key", "lifetime"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "win10pro",
    slug: "windows-10-pro-retail-key-online-activation",
    name: "Windows 10 Pro Retail License Key – Online Activation",
    shortName: "Windows 10 Pro",
    category: "windows",
    subCategory: "Pro",
    brand: "Microsoft",
    price: 699,
    mrp: 1999,
    currency: "INR",
    badge: "Popular",
    rating: 4.8,
    reviewCount: 245,
    inStock: true,
    stockQuantity: 500,
    sku: "WIN10PRO-RTL",
    description:
      "Genuine Windows 10 Pro Retail license key for online activation. Lifetime validity, compatible with 32-bit and 64-bit systems. Includes all Pro features: BitLocker, Remote Desktop, Group Policy, and more.",
    shortDescription:
      "Genuine Windows 10 Pro Retail key. Online activation. Lifetime validity.",
    features: [
      "Online activation supported",
      "BitLocker Drive Encryption",
      "Remote Desktop",
      "Group Policy management",
      "32-bit and 64-bit compatible",
      "Lifetime validity",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Open Settings",
        description: "Go to Start → Settings → Update & Security → Activation.",
      },
      {
        step: 2,
        title: "Enter Product Key",
        description: 'Click "Change product key" and enter the 25-character key.',
      },
      {
        step: 3,
        title: "Activate",
        description: "Click Activate. Windows connects to Microsoft servers and activates.",
      },
    ],
    licenseType: "Retail",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/windows-10-pro-retail-license-key.webp",
        alt: "Windows 10 Pro Retail License Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Windows 10 Pro License Key – ₹699 | DigiWorld4U",
    metaDescription:
      "Buy genuine Windows 10 Pro Retail license key at ₹699. Online activation, lifetime validity, instant email delivery.",
    ogImage: "/images/products/windows-10-pro-retail-license-key.webp",
    tags: ["windows", "windows-10", "pro", "retail", "lifetime"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },

  // ─── OFFICE ───────────────────────────────────────────────────────────────
  {
    id: "office2024pp",
    slug: "office-2024-professional-plus-lifetime-ltsc-license-key",
    name: "Office 2024 Professional Plus Lifetime LTSC License Key",
    shortName: "Office 2024 Pro Plus",
    category: "office",
    subCategory: "Office 2024",
    brand: "Microsoft",
    price: 1299,
    mrp: 3999,
    currency: "INR",
    badge: "🔥 Hot",
    rating: 4.9,
    reviewCount: 189,
    inStock: true,
    stockQuantity: 300,
    sku: "OFF2024PP-LTSC",
    description:
      "Genuine Microsoft Office 2024 Professional Plus LTSC lifetime license key. Includes Word, Excel, PowerPoint, Outlook, OneNote, Access, Publisher, and Teams. One-time purchase with lifetime validity — no annual subscription required.",
    shortDescription:
      "Office 2024 Pro Plus LTSC lifetime key. Includes all apps. No subscription.",
    features: [
      "Includes Word, Excel, PowerPoint, Outlook",
      "OneNote, Access, Publisher, Teams",
      "Lifetime LTSC license — no subscription",
      "1 PC activation",
      "32-bit & 64-bit compatible",
      "Windows 10/11 compatible",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Download Office 2024",
        description:
          "Download the Office 2024 installer from Microsoft's official website or use our provided link.",
      },
      {
        step: 2,
        title: "Install Office",
        description:
          "Run the installer and follow on-screen instructions. Wait 10–20 minutes.",
      },
      {
        step: 3,
        title: "Open any Office app",
        description: "Launch Word, Excel, or any Office application.",
      },
      {
        step: 4,
        title: "Enter Product Key",
        description:
          'Click File → Account → Change Product Key and enter your 25-character key.',
      },
      {
        step: 5,
        title: "Activate",
        description:
          'Click Activate. Office 2024 is now permanently activated with lifetime validity.',
      },
    ],
    licenseType: "OEM",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/office-2024-professional-plus-lifetime-ltsc-license-key.webp",
        alt: "Office 2024 Professional Plus LTSC Lifetime License Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Office 2024 Pro Plus Lifetime Key – ₹1,299 | DigiWorld4U",
    metaDescription:
      "Buy Office 2024 Professional Plus LTSC lifetime key at ₹1,299. No subscription. Includes all apps. Instant delivery.",
    ogImage:
      "/images/products/office-2024-professional-plus-lifetime-ltsc-license-key.webp",
    relatedProducts: [
      "windows-11-pro-ms-office-2024-pro-plus-lifetime-validity-combo-pack",
      "windows-11-pro-license-oem-key",
    ],
    tags: ["office", "office-2024", "pro-plus", "ltsc", "lifetime", "microsoft"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "office2021pp",
    slug: "office-2021-professional-plus-license-key",
    name: "Microsoft Office 2021 Professional Plus License Key",
    shortName: "Office 2021 Pro Plus",
    category: "office",
    subCategory: "Office 2021",
    brand: "Microsoft",
    price: 999,
    mrp: 2999,
    currency: "INR",
    badge: "Popular",
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    stockQuantity: 400,
    sku: "OFF2021PP-KEY",
    description:
      "Genuine Microsoft Office 2021 Professional Plus lifetime license key. Includes Word, Excel, PowerPoint, Outlook, Teams, Access, Publisher, OneNote. Lifetime validity — no subscription needed.",
    shortDescription:
      "Office 2021 Pro Plus lifetime key. All apps included. No subscription required.",
    features: [
      "Word, Excel, PowerPoint, Outlook",
      "Teams, Access, Publisher, OneNote",
      "Lifetime validity — one-time purchase",
      "1 PC / Windows only",
      "32-bit & 64-bit supported",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Download & Install Office 2021",
        description: "Download from Microsoft website and install. Takes 10–20 minutes.",
      },
      {
        step: 2,
        title: "Enter Key on First Launch",
        description: "Open any Office app and enter your product key when prompted.",
      },
      {
        step: 3,
        title: "Complete Activation",
        description: "Click Activate. Your Office 2021 is now permanently activated.",
      },
    ],
    licenseType: "Retail",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/office-2021-professional-plus-license-key.webp",
        alt: "Microsoft Office 2021 Professional Plus License Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Office 2021 Pro Plus Key – ₹999 | DigiWorld4U",
    metaDescription:
      "Buy Office 2021 Professional Plus lifetime key at ₹999. All apps, no subscription. Instant delivery, genuine Microsoft key.",
    ogImage: "/images/products/office-2021-professional-plus-license-key.webp",
    tags: ["office", "office-2021", "pro-plus", "lifetime", "microsoft"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },

  // ─── ANTIVIRUS ────────────────────────────────────────────────────────────
  {
    id: "kts1y",
    slug: "kaspersky-total-security-1-user-1-year",
    name: "Kaspersky Total Security – 1 User, 1 Year",
    shortName: "Kaspersky Total Security 1Y",
    category: "antivirus",
    subCategory: "Kaspersky",
    brand: "Kaspersky",
    price: 299,
    mrp: 1499,
    currency: "INR",
    badge: "Best Value",
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    stockQuantity: 1000,
    sku: "KTS-1U-1Y",
    description:
      "Kaspersky Total Security provides comprehensive protection for your PC, Mac, and mobile devices. Includes antivirus, firewall, safe banking, VPN, parental controls, and password manager. 1 user, 1-year subscription.",
    shortDescription:
      "Kaspersky Total Security 1 user 1 year. Full protection for PC, Mac & mobile.",
    features: [
      "Real-time virus & malware protection",
      "Safe money for secure online banking",
      "Privacy protection & VPN",
      "Parental controls",
      "Password Manager",
      "Webcam protection",
      "Compatible with Windows, Mac & Android",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Download Kaspersky",
        description: "Download Kaspersky Total Security from the official Kaspersky website.",
      },
      {
        step: 2,
        title: "Install",
        description: "Run the installer and complete installation.",
      },
      {
        step: 3,
        title: "Enter Activation Code",
        description: "Open Kaspersky and click 'Enter Activation Code'. Enter your key.",
      },
      {
        step: 4,
        title: "Activate",
        description: "Click Next. Kaspersky activates with 1-year validity.",
      },
    ],
    licenseType: "Subscription",
    validity: "1 Year",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/kaspersky-total-security-1-user-1-year.webp",
        alt: "Kaspersky Total Security 1 User 1 Year License Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Kaspersky Total Security 1Y – ₹299 | DigiWorld4U",
    metaDescription:
      "Buy Kaspersky Total Security 1 user 1 year at ₹299. 80% OFF. Full PC, Mac & mobile protection. Instant delivery.",
    ogImage: "/images/products/kaspersky-total-security-1-user-1-year.webp",
    tags: ["kaspersky", "antivirus", "total-security", "1-year"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "qhts1y",
    slug: "quick-heal-total-security-1-user-1-year",
    name: "Quick Heal Total Security – 1 User, 1 Year",
    shortName: "Quick Heal Total Security 1Y",
    category: "antivirus",
    subCategory: "Quick Heal",
    brand: "Quick Heal",
    price: 349,
    mrp: 999,
    currency: "INR",
    badge: "Popular",
    rating: 4.8,
    reviewCount: 256,
    inStock: true,
    stockQuantity: 800,
    sku: "QHTS-1U-1Y",
    description:
      "Quick Heal Total Security provides advanced protection against viruses, ransomware, spyware, and online threats. Includes parental controls, data backup, safe banking, and tune-up utilities. 1 user, 1-year subscription.",
    shortDescription:
      "Quick Heal Total Security 1 user 1 year. Advanced protection for your PC.",
    features: [
      "Advanced virus & ransomware protection",
      "Safe banking & phishing protection",
      "Parental controls",
      "PC tune-up utilities",
      "Data backup & recovery",
      "24/7 customer support",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Download Quick Heal",
        description: "Download from quickheal.com or use our download link.",
      },
      {
        step: 2,
        title: "Install",
        description: "Run installer and complete setup.",
      },
      {
        step: 3,
        title: "Enter Product Key",
        description: "Open Quick Heal and enter your 20-character product key.",
      },
      {
        step: 4,
        title: "Activate Online",
        description: "Click Activate Now. Quick Heal activates online instantly.",
      },
    ],
    licenseType: "Subscription",
    validity: "1 Year",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/quick-heal-total-security-1-user-1-year.webp",
        alt: "Quick Heal Total Security 1 User 1 Year License Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Quick Heal Total Security 1Y – ₹349 | DigiWorld4U",
    metaDescription:
      "Buy Quick Heal Total Security 1 user 1 year at ₹349. 65% OFF. Genuine key, instant delivery. Advanced PC protection.",
    ogImage: "/images/products/quick-heal-total-security-1-user-1-year.webp",
    tags: ["quick-heal", "antivirus", "total-security", "1-year"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },

  // ─── COMBO ────────────────────────────────────────────────────────────────
  {
    id: "combo11off2024",
    slug: "windows-11-pro-ms-office-2024-pro-plus-lifetime-validity-combo-pack",
    name: "Windows 11 Pro + MS Office 2024 Pro Plus Combo – Lifetime",
    shortName: "Win 11 + Office 2024 Combo",
    category: "combo",
    subCategory: "Windows + Office 2024",
    brand: "Microsoft",
    price: 1799,
    mrp: 4999,
    currency: "INR",
    badge: "Best Value",
    rating: 5.0,
    reviewCount: 112,
    inStock: true,
    stockQuantity: 200,
    sku: "WIN11-OFF2024-COMBO",
    description:
      "The ultimate combo pack for your new PC. Get genuine Windows 11 Pro + Office 2024 Professional Plus lifetime license keys together at a massive discount. Both keys are delivered instantly to your email.",
    shortDescription:
      "Windows 11 Pro + Office 2024 Pro Plus. Lifetime. Best value combo.",
    features: [
      "Windows 11 Pro — lifetime OEM key",
      "Office 2024 Pro Plus — lifetime LTSC key",
      "Word, Excel, PowerPoint, Outlook + all apps",
      "BitLocker, Remote Desktop & Pro features",
      "Save ₹499 vs buying separately",
      "Instant email delivery",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Activate Windows 11 Pro",
        description: "Follow Windows activation steps using the Windows key from email.",
      },
      {
        step: 2,
        title: "Install & Activate Office 2024",
        description: "Download, install, and activate Office 2024 using the Office key from email.",
      },
    ],
    licenseType: "OEM",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/windows-11-pro-ms-office-2024-pro-plus-lifetime-validity-combo-pack.webp",
        alt: "Windows 11 Pro + Office 2024 Pro Plus Combo Pack | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Win 11 Pro + Office 2024 Combo – ₹1,799 | DigiWorld4U",
    metaDescription:
      "Buy Windows 11 Pro + Office 2024 Pro Plus combo at ₹1,799. Save 64%. Genuine lifetime keys, instant delivery.",
    ogImage:
      "/images/products/windows-11-pro-ms-office-2024-pro-plus-lifetime-validity-combo-pack.webp",
    tags: ["windows-11", "office-2024", "combo", "lifetime", "microsoft"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },

  // ─── ADOBE ────────────────────────────────────────────────────────────────
  {
    id: "adobeacrpro2022",
    slug: "adobe-acrobat-pro-dc-2022-lifetime-serial-key",
    name: "Adobe Acrobat Pro DC 2022 – Lifetime Serial Key for Windows",
    shortName: "Adobe Acrobat Pro DC 2022",
    category: "adobe",
    subCategory: "Acrobat Pro DC",
    brand: "Adobe",
    price: 1499,
    mrp: 4999,
    currency: "INR",
    badge: "Popular",
    rating: 4.8,
    reviewCount: 156,
    inStock: true,
    stockQuantity: 150,
    sku: "ADOBE-ACRPRO-2022",
    description:
      "Genuine Adobe Acrobat Pro DC 2022 lifetime serial key for Windows. Edit, create, sign, and manage PDF files professionally. One-time purchase — no Adobe subscription required.",
    shortDescription:
      "Adobe Acrobat Pro DC 2022 lifetime key. Edit & sign PDFs. No subscription.",
    features: [
      "Create, edit, and convert PDF files",
      "Electronic signature support",
      "OCR text recognition",
      "Form creation & filling",
      "Redaction & security features",
      "One-time purchase — no subscription",
      "Windows compatible",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Download Adobe Acrobat",
        description: "Download Adobe Acrobat Pro DC 2022 from Adobe's website.",
      },
      {
        step: 2,
        title: "Install",
        description: "Run the installer and complete installation.",
      },
      {
        step: 3,
        title: "Enter Serial Key",
        description: "Click 'I have a serial number' and enter your key.",
      },
      {
        step: 4,
        title: "Activate",
        description: "Complete activation. Adobe Acrobat is now permanently activated.",
      },
    ],
    licenseType: "Retail",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/adobe-acrobat-pro-dc-2022-lifetime-serial-key.webp",
        alt: "Adobe Acrobat Pro DC 2022 Lifetime Serial Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Adobe Acrobat Pro DC 2022 Key – ₹1,499 | DigiWorld4U",
    metaDescription:
      "Buy Adobe Acrobat Pro DC 2022 lifetime key at ₹1,499. 70% OFF. Edit & sign PDFs. Genuine serial key, instant delivery.",
    ogImage: "/images/products/adobe-acrobat-pro-dc-2022-lifetime-serial-key.webp",
    tags: ["adobe", "acrobat", "pro-dc", "pdf", "lifetime"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },

  // ─── AUTODESK ─────────────────────────────────────────────────────────────
  {
    id: "autocad2026",
    slug: "autodesk-autocad-2026-license-key",
    name: "Autodesk AutoCAD 2026 License Key – 1 Year",
    shortName: "AutoCAD 2026 1Y",
    category: "autodesk",
    subCategory: "AutoCAD",
    brand: "Autodesk",
    price: 3999,
    mrp: 12999,
    currency: "INR",
    badge: "Latest",
    rating: 4.9,
    reviewCount: 45,
    inStock: true,
    stockQuantity: 50,
    sku: "AUTOCAD-2026-1Y",
    description:
      "Genuine Autodesk AutoCAD 2026 license key for 1 year. The world's leading CAD software for 2D drafting, 3D modeling, and design. Includes all AutoCAD toolsets. Instant email delivery.",
    shortDescription:
      "AutoCAD 2026 genuine 1-year license. Full CAD toolset. Instant delivery.",
    features: [
      "2D drafting and annotation",
      "3D modeling and visualization",
      "All AutoCAD toolsets included",
      "Cloud storage & collaboration",
      "Mobile & web app access",
      "1-year subscription",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Download AutoCAD 2026",
        description: "Download from Autodesk's website using your license key.",
      },
      {
        step: 2,
        title: "Install",
        description: "Run installer and sign in with your Autodesk account.",
      },
      {
        step: 3,
        title: "Enter Serial Number",
        description: "Enter the serial number and product key from your order email.",
      },
      {
        step: 4,
        title: "Activate",
        description: "Complete online activation. AutoCAD 2026 is now active for 1 year.",
      },
    ],
    licenseType: "Subscription",
    validity: "1 Year",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/autodesk-autocad-2026-license-key.webp",
        alt: "Autodesk AutoCAD 2026 License Key 1 Year | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "AutoCAD 2026 License Key 1Y – ₹3,999 | DigiWorld4U",
    metaDescription:
      "Buy AutoCAD 2026 genuine 1-year license at ₹3,999. 69% OFF. Full toolset, instant delivery. Best price in India.",
    ogImage: "/images/products/autodesk-autocad-2026-license-key.webp",
    tags: ["autodesk", "autocad", "2026", "cad", "1-year"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },

  // ─── SERVER ───────────────────────────────────────────────────────────────
  {
    id: "winsrv2025std",
    slug: "windows-server-2025-standard-license-key",
    name: "Windows Server 2025 Standard License Key – Lifetime",
    shortName: "Windows Server 2025 Standard",
    category: "server",
    subCategory: "Windows Server 2025",
    brand: "Microsoft",
    price: 3999,
    mrp: 11999,
    currency: "INR",
    badge: "Latest",
    rating: 4.9,
    reviewCount: 34,
    inStock: true,
    stockQuantity: 80,
    sku: "WINSRV-2025-STD",
    description:
      "Genuine Windows Server 2025 Standard lifetime license key. Supports up to 16 cores with 2 VMs. Ideal for small to medium businesses. Instant email delivery with activation guide.",
    shortDescription:
      "Windows Server 2025 Standard lifetime key. 16-core, 2 VMs. Instant delivery.",
    features: [
      "Supports up to 16 processor cores",
      "2 virtual machine licenses",
      "Active Directory & DNS",
      "Hyper-V virtualization",
      "Enhanced security features",
      "Lifetime validity",
    ],
    activationSteps: [
      {
        step: 1,
        title: "Install Windows Server 2025",
        description: "Install from ISO or DVD. Complete the setup wizard.",
      },
      {
        step: 2,
        title: "Enter Product Key",
        description: "During setup or after, go to Server Manager → Local Server → Product ID.",
      },
      {
        step: 3,
        title: "Activate Online",
        description: "Click Activate Windows. Enter the product key and activate online.",
      },
    ],
    licenseType: "OEM",
    validity: "Lifetime",
    devices: 1,
    deliveryMethod: "Email",
    deliveryTime: "2–15 minutes",
    images: [
      {
        src: "/images/products/windows-server-2025-standard-license-key.webp",
        alt: "Windows Server 2025 Standard License Key | DigiWorld4U",
        isPrimary: true,
      },
    ],
    metaTitle: "Windows Server 2025 Standard Key – ₹3,999 | DigiWorld4U",
    metaDescription:
      "Buy Windows Server 2025 Standard lifetime key at ₹3,999. 67% OFF. Genuine, instant delivery. Best price in India.",
    ogImage: "/images/products/windows-server-2025-standard-license-key.webp",
    tags: ["windows-server", "2025", "standard", "server", "lifetime"],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
];

// ─── HELPER FUNCTIONS ──────────────────────────────────────────────────────

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  if (!product.relatedProducts?.length) {
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.slug !== product.slug
    ).slice(0, limit);
  }
  return product.relatedProducts
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => !!p)
    .slice(0, limit);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}

export function getAllCategorySlugs(): string[] {
  return Object.keys(CATEGORY_META);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, mrp: number): number {
  return Math.round((1 - price / mrp) * 100);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.badge).slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
}

// ─── REVIEWS ──────────────────────────────────────────────────────────────

export const REVIEWS: ProductReview[] = [
  {
    id: "r1",
    productId: "win11pro",
    author: "Rajesh Kumar",
    location: "Mumbai",
    rating: 5,
    title: "Genuine key, instant activation!",
    body: "Received the key within 2 minutes. Activated perfectly on first try. Best price I found online for a genuine Windows 11 Pro key. Highly recommend DigiWorld4U!",
    verified: true,
    date: "2025-01-15",
  },
  {
    id: "r2",
    productId: "win11pro",
    author: "Priya Sharma",
    location: "Delhi",
    rating: 5,
    title: "100% genuine, excellent support",
    body: "Support team was very helpful during activation. Key worked perfectly. Will definitely order again!",
    verified: true,
    date: "2025-02-08",
  },
  {
    id: "r3",
    productId: "office2024pp",
    author: "Amit Desai",
    location: "Bangalore",
    rating: 5,
    title: "Office 2024 activated perfectly",
    body: "Got Office 2024 Pro Plus at an amazing price. The activation guide was very clear. All apps working perfectly!",
    verified: true,
    date: "2025-01-22",
  },
  {
    id: "r4",
    productId: "kts1y",
    author: "Sunita Mehta",
    location: "Chennai",
    rating: 5,
    title: "Kaspersky at unbeatable price",
    body: "Kaspersky Total Security at this price is unbeatable! Key activated instantly. Will reorder when it expires.",
    verified: true,
    date: "2025-03-10",
  },
];

export function getProductReviews(productId: string): ProductReview[] {
  return REVIEWS.filter((r) => r.productId === productId);
}

export const COUPONS = {
  WIN20: { code: "WIN20", discount: 0.2, label: "WIN20 – 20% OFF", minAmount: 500 },
  OFFICE15: { code: "OFFICE15", discount: 0.15, label: "OFFICE15 – 15% OFF", minAmount: 800 },
  SAVE10: { code: "SAVE10", discount: 0.1, label: "SAVE10 – 10% OFF", minAmount: 0 },
} as const;
