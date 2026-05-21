"use client";
// app/contact/page.tsx
import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Clock, MessageCircle, Send, Check, ChevronRight, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/products";

const CONTACT_FAQS = [
  {
    q: "I paid but didn't receive my key. What do I do?",
    a: "Check your spam/junk folder first. If not found within 15 minutes, contact us via email or WhatsApp with your Order ID and we'll resend immediately.",
  },
  {
    q: "My key isn't working. Can I get a replacement?",
    a: "Yes! We offer free key replacements within 7 days. Contact us with your Order ID, the key you received, and a screenshot of the error — we resolve within 2 hours.",
  },
  {
    q: "Do you offer bulk or corporate pricing?",
    a: "Yes. We offer special pricing for 10+ licenses, educational institutions, and IT companies. Contact us via the form or WhatsApp for a custom quote.",
  },
  {
    q: "Can I get a refund?",
    a: "Refunds are available within 7 days if the key is unused and non-activated. Once a key is activated, it cannot be refunded. See our Returns Policy for full details.",
  },
  {
    q: "How long does activation support take?",
    a: "Our team typically responds within 30 minutes during business hours, and within 2 hours at night. Activation guides are also available instantly on each product page.",
  },
];

interface FormState {
  name: string;
  email: string;
  orderId: string;
  subject: string;
  message: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

const SUBJECTS = [
  "Activation Help",
  "Order Not Received",
  "Wrong Key Delivered",
  "Refund Request",
  "Bulk / Enterprise Pricing",
  "General Inquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "", email: "", orderId: "", subject: "", message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required.";
    if (!form.subject) e.subject = "Please select a subject.";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Simulate API call — replace with real endpoint
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  }

  function update(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-hero py-12 sm:py-16">
        <div className="container-site text-center">
          <nav className="mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center justify-center gap-1 text-sm text-blue-200">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li className="text-blue-400">›</li>
              <li className="text-white font-medium">Contact Us</li>
            </ol>
          </nav>
          <h1 className="font-display text-4xl font-extrabold text-white mb-3">
            We&apos;re Here to Help
          </h1>
          <p className="text-blue-200 max-w-xl mx-auto">
            Questions about activation, orders, or bulk pricing? Our team responds within 30 minutes.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="container-site -mt-6 relative z-10 mb-10">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: Mail, title: "Email Support", detail: SITE_CONFIG.email, sub: "Response within 30 min", href: `mailto:${SITE_CONFIG.email}`, color: "text-brand-600 bg-brand-50" },
            { icon: MessageCircle, title: "WhatsApp Chat", detail: SITE_CONFIG.phone, sub: "Available 24/7", href: `https://wa.me/${SITE_CONFIG.whatsapp}`, color: "text-green-600 bg-green-50" },
            { icon: Clock, title: "Business Hours", detail: "Mon – Sat", sub: "9:00 AM – 9:00 PM IST", href: null, color: "text-yellow-600 bg-yellow-50" },
          ].map(({ icon: Icon, title, detail, sub, href, color }) => (
            <div key={title} className="card p-6 text-center">
              <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="font-semibold text-gray-900 mb-1">{title}</h2>
              {href ? (
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="text-brand-600 font-semibold text-sm hover:underline">
                  {detail}
                </a>
              ) : (
                <p className="text-gray-700 font-semibold text-sm">{detail}</p>
              )}
              <p className="text-gray-400 text-xs mt-1">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + FAQ */}
      <div className="container-site pb-16">
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact form */}
          <div className="card p-8">
            <h2 className="font-display font-bold text-xl text-brand-950 mb-6">Send Us a Message</h2>

            {status === "success" ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">
                  We&apos;ve received your message and will reply to <strong>{form.email}</strong> within 30 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name" type="text" value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Rajesh Kumar"
                    className={cn("input", errors.name && "border-red-400")}
                    autoComplete="name"
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="c-email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="c-email" type="email" value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="rajesh@email.com"
                    className={cn("input", errors.email && "border-red-400")}
                    autoComplete="email"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email}</p>}
                </div>

                {/* Order ID */}
                <div>
                  <label htmlFor="orderId" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Order ID <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="orderId" type="text" value={form.orderId}
                    onChange={(e) => update("orderId", e.target.value)}
                    placeholder="#DW4U-12345"
                    className="input"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="subject" value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    className={cn("input", errors.subject && "border-red-400")}
                  >
                    <option value="">Select a topic…</option>
                    {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message" rows={4} value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Describe your issue or question in detail…"
                    className={cn("input resize-none", errors.message && "border-red-400")}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary w-full py-4 text-base"
                >
                  {status === "submitting" ? (
                    <><div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Sending…</>
                  ) : (
                    <><Send className="w-5 h-5" /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-display font-bold text-xl text-brand-950 mb-6">Quick Answers</h2>
            <div className="space-y-3 mb-8">
              {CONTACT_FAQS.map((faq, i) => (
                <div key={i} className="card overflow-hidden">
                  <button
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-semibold text-sm text-gray-900 hover:text-brand-700 focus:outline-none"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{faq.q}</span>
                    <ChevronRight className={cn("w-4 h-4 text-gray-400 flex-shrink-0 ml-3 transition-transform duration-200", openFaq === i && "rotate-90")} />
                  </button>
                  {openFaq === i && (
                    <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Guides */}
            <div className="card p-6 bg-brand-50 border-brand-100">
              <h3 className="font-semibold text-brand-900 mb-4">Popular Activation Guides</h3>
              <div className="space-y-2">
                {[
                  { label: "Windows 10/11 Pro Activation Guide", href: "/guides/windows-activation", icon: "🪟" },
                  { label: "Office 2021/2024 Installation Guide", href: "/guides/office-installation", icon: "📄" },
                  { label: "Office 365 Activation Guide", href: "/guides/office-365", icon: "☁️" },
                  { label: "Antivirus Setup Guide", href: "/guides/antivirus-setup", icon: "🛡️" },
                ].map(({ label, href, icon }) => (
                  <Link key={href} href={href} className="flex items-center gap-2 text-sm text-brand-700 hover:text-brand-900 hover:underline">
                    <span>{icon}</span> {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
