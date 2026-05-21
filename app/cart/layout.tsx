// app/cart/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart | DigiWorld4U",
  description: "Review your software license keys before checkout. Secure payment, instant delivery.",
  robots: { index: false, follow: false },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
