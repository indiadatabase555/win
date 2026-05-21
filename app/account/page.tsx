"use client";
// app/account/page.tsx
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package, Key, Wallet, User, Headphones,
  Copy, Eye, EyeOff, Check, ChevronRight,
  Star, Shield, Zap, RefreshCw, LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "orders" | "keys" | "wallet" | "profile" | "support";

// Demo order data — replace with real API
const DEMO_ORDERS = [
  {
    id: "DW4U-2025-001", date: "15 Jan 2025",
    product: "Windows 11 Pro License Key", price: 899,
    status: "Completed", key: "XXXXX-XXXXX-XXXXX-XXXXX-WIN11",
  },
  {
    id: "DW4U-2025-002", date: "22 Feb 2025",
    product: "Kaspersky Total Security 1U 1Y", price: 299,
    status: "Completed", key: "YYYYY-YYYYY-YYYYY-YYYYY-KTS1Y",
  },
  {
    id: "DW4U-2025-003", date: "10 Mar 2025",
    product: "Office 2021 Pro Plus License Key", price: 999,
    status: "Completed", key: "ZZZZZ-ZZZZZ-ZZZZZ-ZZZZZ-OFF21",
  },
];

const SUPPORT_GUIDES = [
  { icon: "🪟", label: "Windows 10/11 Activation Guide", href: "/guides/windows-activation" },
  { icon: "📄", label: "Office 2021/2024 Installation Guide", href: "/guides/office-installation" },
  { icon: "☁️", label: "Office 365 Activation Guide", href: "/guides/office-365" },
  { icon: "🍎", label: "Office 2021 H&B for Mac Guide", href: "/guides/office-mac" },
  { icon: "🛡️", label: "Antivirus Setup Guide", href: "/guides/antivirus-setup" },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [walletAmt, setWalletAmt] = useState("");
  const [profile, setProfile] = useState({ firstName: "Rajesh", lastName: "Kumar", email: "rajesh@email.com", phone: "" });
  const [profileSaved, setProfileSaved] = useState(false);

  function toggleKey(id: string) {
    setVisibleKeys((v) => ({ ...v, [id]: !v[id] }));
  }

  async function copyKey(key: string, id: string) {
    await navigator.clipboard.writeText(key);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  }

  const TABS: { id: Tab; icon: React.ElementType; label: string }[] = [
    { id: "orders",  icon: Package,      label: "My Orders" },
    { id: "keys",    icon: Key,          label: "License Keys" },
    { id: "wallet",  icon: Wallet,       label: "Wallet" },
    { id: "profile", icon: User,         label: "Profile" },
    { id: "support", icon: Headphones,   label: "Support" },
  ];

  return (
    <div className="container-site py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-950">My Account</h1>
        <button className="btn-secondary text-sm py-2 flex items-center gap-2 text-red-500 border-red-200 hover:bg-red-50">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          {/* Profile card */}
          <div className="card p-5 mb-4 text-center">
            <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-brand-700">
              {profile.firstName[0]}{profile.lastName[0]}
            </div>
            <p className="font-semibold text-gray-900">{profile.firstName} {profile.lastName}</p>
            <p className="text-gray-400 text-xs mt-0.5">{profile.email}</p>
            <div className="mt-3 bg-brand-50 rounded-lg px-3 py-2">
              <span className="text-gray-500 text-sm">Wallet:</span>
              <span className="font-bold text-brand-700 ml-1 text-sm">₹0.00</span>
            </div>
          </div>

          {/* Tab nav */}
          <nav className="card overflow-hidden" aria-label="Account navigation">
            {TABS.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium border-l-2 transition-all duration-200",
                  "border-b border-gray-100 last:border-b-0",
                  activeTab === id
                    ? "border-l-brand-600 bg-brand-50 text-brand-700 font-semibold"
                    : "border-l-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
                aria-current={activeTab === id ? "page" : undefined}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
                {activeTab === id && <ChevronRight className="w-4 h-4 ml-auto text-brand-500" />}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main panels */}
        <div className="lg:col-span-3">

          {/* ── Orders ── */}
          {activeTab === "orders" && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-lg text-brand-950">Order History</h2>
                <input
                  type="search"
                  placeholder="Search orders…"
                  className="input text-sm py-2 w-48"
                />
              </div>
              <div className="space-y-4">
                {DEMO_ORDERS.map((order) => (
                  <div key={order.id} className="border border-gray-100 rounded-2xl p-5">
                    <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{order.product}</p>
                        <p className="text-gray-400 text-xs mt-0.5">
                          Order: <span className="font-mono">{order.id}</span> · {order.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="badge badge-green">✅ {order.status}</span>
                        <span className="font-bold text-brand-700">₹{order.price.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                    {/* License key row */}
                    <div className="bg-gray-50 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-gray-400 mb-0.5">License Key</p>
                        <p className="font-mono text-sm text-gray-800 tracking-wider truncate">
                          {visibleKeys[order.id] ? order.key : order.key.replace(/[A-Z0-9]/g, "•")}
                        </p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => toggleKey(order.id)}
                          className="btn-secondary text-xs py-1.5 px-3"
                          aria-label={visibleKeys[order.id] ? "Hide key" : "Show key"}
                        >
                          {visibleKeys[order.id]
                            ? <><EyeOff className="w-3.5 h-3.5" /> Hide</>
                            : <><Eye className="w-3.5 h-3.5" /> Show</>}
                        </button>
                        <button
                          onClick={() => copyKey(order.key, order.id)}
                          className={cn(
                            "btn-secondary text-xs py-1.5 px-3 transition-all",
                            copiedKey === order.id && "bg-green-50 border-green-200 text-green-600"
                          )}
                          aria-label="Copy license key"
                        >
                          {copiedKey === order.id
                            ? <><Check className="w-3.5 h-3.5" /> Copied!</>
                            : <><Copy className="w-3.5 h-3.5" /> Copy</>}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── License Keys ── */}
          {activeTab === "keys" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-brand-950 mb-6">License Keys</h2>
              <div className="space-y-4">
                {DEMO_ORDERS.map((order) => (
                  <div key={order.id} className="border border-gray-100 rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{order.product}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{order.date} · Order {order.id}</p>
                      </div>
                      <span className="badge badge-green">Active</span>
                    </div>
                    <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
                      <p className="text-xs font-semibold text-brand-600 mb-1.5">License Key</p>
                      <p className="font-mono text-base text-brand-900 tracking-[0.15em] select-all">
                        {order.key}
                      </p>
                      <button
                        onClick={() => copyKey(order.key, `key-${order.id}`)}
                        className="mt-2 text-xs text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1"
                      >
                        {copiedKey === `key-${order.id}`
                          ? <><Check className="w-3 h-3" /> Copied!</>
                          : <><Copy className="w-3 h-3" /> Copy Key</>}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Wallet ── */}
          {activeTab === "wallet" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-brand-950 mb-6">Wallet</h2>

              {/* Balance card */}
              <div className="bg-cta-gradient rounded-2xl p-6 text-white mb-6">
                <p className="text-blue-100 text-sm mb-1">Available Balance</p>
                <p className="font-display text-5xl font-extrabold">₹0.00</p>
                <p className="text-blue-200 text-xs mt-2">Use wallet balance on your next purchase for instant checkout.</p>
              </div>

              {/* Add money */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Add Money to Wallet</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {[100, 250, 500, 1000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setWalletAmt(String(amt))}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all",
                        walletAmt === String(amt)
                          ? "border-brand-500 bg-brand-50 text-brand-700"
                          : "border-gray-200 text-gray-600 hover:border-brand-300"
                      )}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <input
                    type="number"
                    value={walletAmt}
                    onChange={(e) => setWalletAmt(e.target.value)}
                    placeholder="Custom amount"
                    className="input flex-1"
                    min={1}
                  />
                  <button className="btn-primary px-6">Add Money</button>
                </div>
              </div>

              {/* Transaction history */}
              <div className="border-t border-gray-100 pt-5">
                <h3 className="font-semibold text-gray-900 mb-3">Transaction History</h3>
                <div className="text-center py-10 text-gray-400">
                  <Wallet className="w-10 h-10 mx-auto mb-3 text-gray-200" />
                  <p>No wallet transactions yet.</p>
                </div>
              </div>
            </div>
          )}

          {/* ── Profile ── */}
          {activeTab === "profile" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-brand-950 mb-6">Profile Details</h2>
              <form onSubmit={saveProfile} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pf-fname" className="block text-sm font-semibold text-gray-700 mb-1.5">First Name</label>
                    <input id="pf-fname" type="text" value={profile.firstName}
                      onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
                      className="input" autoComplete="given-name" />
                  </div>
                  <div>
                    <label htmlFor="pf-lname" className="block text-sm font-semibold text-gray-700 mb-1.5">Last Name</label>
                    <input id="pf-lname" type="text" value={profile.lastName}
                      onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
                      className="input" autoComplete="family-name" />
                  </div>
                </div>
                <div>
                  <label htmlFor="pf-email" className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <input id="pf-email" type="email" value={profile.email}
                    onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                    className="input" autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="pf-phone" className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                  <input id="pf-phone" type="tel" value={profile.phone}
                    onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210" className="input" autoComplete="tel" />
                </div>

                <hr className="border-gray-100" />
                <h3 className="font-semibold text-gray-800">Change Password</h3>
                <div>
                  <label htmlFor="pf-cur-pw" className="block text-sm font-semibold text-gray-700 mb-1.5">Current Password</label>
                  <input id="pf-cur-pw" type="password" placeholder="••••••••" className="input" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pf-new-pw" className="block text-sm font-semibold text-gray-700 mb-1.5">New Password</label>
                    <input id="pf-new-pw" type="password" placeholder="••••••••" className="input" />
                  </div>
                  <div>
                    <label htmlFor="pf-confirm-pw" className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm Password</label>
                    <input id="pf-confirm-pw" type="password" placeholder="••••••••" className="input" />
                  </div>
                </div>

                <button type="submit" className={cn("btn-primary px-8", profileSaved && "bg-green-500")}>
                  {profileSaved ? <><Check className="w-4 h-4" /> Saved!</> : "Save Changes"}
                </button>
              </form>
            </div>
          )}

          {/* ── Support ── */}
          {activeTab === "support" && (
            <div className="card p-6">
              <h2 className="font-display font-bold text-lg text-brand-950 mb-6">Support & Help</h2>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "📧", title: "Email Support", detail: "support@digiworld4u.in", sub: "Response within 30 min", href: "mailto:support@digiworld4u.in", color: "bg-brand-50 text-brand-600" },
                  { icon: "💬", title: "WhatsApp Chat", detail: "+91 99999 99999", sub: "Available 24/7", href: "https://wa.me/919999999999", color: "bg-green-50 text-green-600" },
                ].map(({ icon, title, detail, sub, href, color }) => (
                  <a key={title} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    className="card-hover p-5 flex items-start gap-4">
                    <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center text-xl flex-shrink-0`}>{icon}</div>
                    <div>
                      <p className="font-semibold text-gray-900">{title}</p>
                      <p className="text-brand-600 text-sm font-medium">{detail}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{sub}</p>
                    </div>
                  </a>
                ))}
              </div>

              <h3 className="font-semibold text-gray-900 mb-4">Activation Guides</h3>
              <div className="space-y-2">
                {SUPPORT_GUIDES.map(({ icon, label, href }) => (
                  <Link key={href} href={href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-50 transition-colors border border-transparent hover:border-brand-100">
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm text-gray-700 font-medium">{label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
