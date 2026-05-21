// app/shop/layout.tsx
import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/products";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shop All Software Licenses – Best Price India | DigiWorld4U",
  description: `Browse ${PRODUCTS.length}+ genuine software license keys: Windows, MS Office, Antivirus, Adobe, Autodesk. Instant email delivery. Lowest prices guaranteed.`,
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop All Software Licenses | DigiWorld4U",
    description: `${PRODUCTS.length}+ genuine licenses — Windows, Office, Antivirus, Adobe, Autodesk. Instant delivery.`,
    url: absoluteUrl("/shop"),
    images: [{ url: absoluteUrl("/images/og-default.webp"), width: 1200, height: 630 }],
  },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
