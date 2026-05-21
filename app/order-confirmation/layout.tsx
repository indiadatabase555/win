// app/order-confirmation/layout.tsx
// Provides metadata for the order confirmation page (which is a client component)
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed – Your License Key Is On Its Way! | DigiWorld4U",
  description:
    "Your software license key has been sent to your email. Follow our activation guide to get started immediately.",
  robots: { index: false, follow: false },
};

export default function OrderConfirmationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
