// app/layout.tsx — Root layout with fonts, providers, global metadata
import type { Metadata, Viewport } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "@/styles/globals.css";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/components/ui/Toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import { OrganizationSchema, WebsiteSchema } from "@/components/seo/SchemaRenderer";
import { SITE_CONFIG } from "@/lib/products";
import { absoluteUrl } from "@/lib/utils";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a45ee",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "software license keys india",
    "windows 11 pro key",
    "microsoft office 2024 key",
    "kaspersky antivirus key",
    "genuine license keys",
    "instant delivery software",
    "digiworld4u",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: absoluteUrl("/images/og-default.webp"),
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} – Genuine Software License Keys`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [absoluteUrl("/images/og-default.webp")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <OrganizationSchema />
        <WebsiteSchema />
      </head>
      <body className="bg-white font-body text-gray-800 antialiased">
        <ToastProvider>
        <CartProvider>
          {/* Announcement bar */}
          <div className="bg-brand-950 text-white text-xs py-2 overflow-hidden">
            <div className="flex whitespace-nowrap animate-ticker">
              {[
                "⚡ Instant Email Delivery",
                "🛡️ 100% Genuine Licenses",
                "🎉 Use WIN20 for 20% OFF Windows",
                "🇮🇳 Trusted by 50,000+ Customers",
                "⚡ Instant Email Delivery",
                "🛡️ 100% Genuine Licenses",
                "🎉 Use WIN20 for 20% OFF Windows",
                "🇮🇳 Trusted by 50,000+ Customers",
              ].map((text, i) => (
                <span key={i} className="mx-10 text-sm">
                  {text}
                </span>
              ))}
            </div>
          </div>
          <Header />
          <CartDrawer />
          <main id="main-content">{children}</main>
          <Footer />
        </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
