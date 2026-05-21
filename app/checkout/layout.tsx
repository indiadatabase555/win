// app/checkout/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Checkout | DigiWorld4U",
  description: "Complete your software license purchase securely. SSL encrypted, instant delivery.",
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
