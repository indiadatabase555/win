// app/account/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account | DigiWorld4U",
  description: "Manage your orders, download license keys, update profile, and manage your wallet.",
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
