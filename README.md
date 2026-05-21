# DigiWorld4U — Next.js 14 E-Commerce Storefront

Production-ready, ultra-fast, SEO-optimised digital software license store built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

---

## Quick Start

```bash
# 1. Extract the archive
tar -xzf digiworld4u-nextjs.tar.gz
cd digiworld4u

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local
# Edit .env.local with your values

# 4. Run dev server
npm run dev
# → http://localhost:3000

# 5. Production build
npm run build && npm start
```

---

## Repository Structure

```
digiworld4u/
├── app/                              ← Next.js App Router
│   ├── layout.tsx                    ← Root layout: fonts, providers, announcement bar
│   ├── page.tsx                      ← Homepage: hero, categories, products, FAQ, CTA
│   ├── not-found.tsx                 ← Global 404 page
│   ├── shop/page.tsx                 ← Full catalog: search, category tabs, pagination
│   ├── cart/page.tsx                 ← Cart: qty stepper, coupon, order summary
│   ├── checkout/page.tsx             ← Checkout: billing form, 4 payment methods, validation
│   ├── order-confirmation/page.tsx   ← Confirmation: confetti, order details, guides
│   ├── product/[slug]/page.tsx       ← Product detail: schema, tabs, sticky ATC
│   ├── product-category/[...cat]/    ← Category: hero, SEO content, client filters
│   ├── sitemap.xml/route.ts          ← Dynamic sitemap index + split sitemaps
│   ├── robots.txt/route.ts           ← Crawl-budget-optimised robots.txt
│   └── api/
│       ├── webhook/route.ts          ← Payment fulfillment: key delivery, idempotency
│       └── search/route.ts           ← Search API endpoint
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx                ← Sticky nav, live search, cart badge, mobile menu
│   │   ├── Footer.tsx                ← Trust signals, links, payment badges
│   │   └── CartDrawer.tsx            ← Slide-over cart: items, coupon, checkout
│   ├── product/
│   │   ├── ProductCard.tsx           ← Reusable card: schema microdata, add-to-cart
│   │   ├── ProductDetailClient.tsx   ← ATC, qty stepper, sticky mobile bar (IntersectionObserver)
│   │   └── ProductTabsClient.tsx     ← ARIA tabs: Description, Activation, Req, Reviews
│   ├── category/
│   │   └── CategoryPageClient.tsx    ← Sidebar filters: brand, validity, price range, sort
│   └── seo/
│       └── SchemaRenderer.tsx        ← JSON-LD: Product, BreadcrumbList, Organization, FAQ
│
├── context/
│   └── CartContext.tsx               ← Global cart: localStorage sync, coupon, totals
│
├── lib/
│   ├── products.ts                   ← Full product catalog + helpers
│   └── utils.ts                      ← cn(), formatPrice, generateOrderId, etc.
│
├── types/
│   └── index.ts                      ← All TypeScript interfaces
│
├── styles/
│   └── globals.css                   ← Tailwind base + custom components + animations
│
├── public/images/products/           ← SEO-named product images (slug.webp)
├── next.config.ts                    ← Image optimization, security headers, compression
├── tailwind.config.ts                ← Brand design tokens, animations
├── tsconfig.json
└── .env.example                      ← All required env vars
```

---

## SEO Architecture

### 1. JSON-LD Schemas (every product page)
- **Product** schema with nested `Offer` (price, currency INR, stock), `Brand`, `AggregateRating`, `Review`
- **BreadcrumbList** tracing Home → Category → Product
- **Organization** + **WebSite** with SearchAction on root layout
- **FAQPage** on homepage for rich FAQ snippets

### 2. Dynamic Metadata (`generateMetadata`)
Every route exports a `generateMetadata` function providing:
- Title tags ≤ 60 chars, descriptions ≤ 155 chars with purchase keywords
- Canonical URLs matching current path
- OpenGraph + Twitter card images from product assets

### 3. Static Generation
`generateStaticParams` pre-renders all product and category pages at build time for maximum Core Web Vitals performance.

### 4. Image SEO
All product images follow the convention:
```
/public/images/products/{product-slug}.webp
```
Every `<Image />` call includes descriptive `alt` text with focus keywords, explicit `width`/`height` to eliminate CLS, and `loading="lazy"` except above-the-fold hero images.

### 5. Content Silos
URL structure enforces topical authority:
```
/product-category/antivirus/          ← category silo
/product-category/antivirus/kaspersky ← sub-category silo
/product/kaspersky-total-security-...  ← product leaf
```

### 6. Crawl Budget
`robots.txt` blocks `/cart`, `/checkout`, `/account`, `/api/*`, `/get-cid` — keeping Google focused on high-value product and category pages.

---

## Cart System

The `CartContext` uses `useReducer` with full TypeScript types and `localStorage` persistence:

```tsx
const { addItem, removeItem, updateQuantity, applyCoupon, total } = useCart();

// Add to cart
addItem(product, 1);

// Apply coupon (returns boolean)
const ok = applyCoupon("WIN20"); // 20% off

// Get computed totals
console.log(subtotal, discount, total, itemCount);
```

Built-in coupon codes: `WIN20` (20%), `OFFICE15` (15%), `SAVE10` (10%)

---

## Webhook Handler

`POST /api/webhook` processes Razorpay payment events:

```
payment.success → verify signature → idempotency check → deliver keys → send email
payment.failed  → update order status
payment.refunded → update order status → invalidate keys
```

Set `RAZORPAY_WEBHOOK_SECRET` in `.env.local` and configure the webhook URL in your Razorpay dashboard.

---

## Adding Products

Edit `lib/products.ts` and add to the `PRODUCTS` array:

```ts
{
  id: "my-product-id",
  slug: "product-name-matching-image-filename",
  name: "Full Product Name for SEO",
  category: "windows", // windows | office | antivirus | adobe | autodesk | server | combo
  brand: "Microsoft",
  price: 899,
  mrp: 2499,
  // ... see types/index.ts for full interface
}
```

Add a matching image at:
```
public/images/products/product-name-matching-image-filename.webp
```

---

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

Set all env vars from `.env.example` in Vercel project settings.

### Self-hosted (Docker)
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

### Pre-launch Checklist
- [ ] Replace Tailwind CDN with production PostCSS build
- [ ] Add real product `.webp` images in `public/images/products/`
- [ ] Configure Razorpay keys in `.env.local`
- [ ] Set up email delivery (Resend/SendGrid) in webhook handler
- [ ] Add Google Analytics 4 / GTM script
- [ ] Submit sitemaps to Google Search Console
- [ ] Verify JSON-LD with Google Rich Results Test
- [ ] Run Lighthouse and fix any remaining Core Web Vitals issues
- [ ] Enable Gzip/Brotli on your CDN/hosting provider

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (strict mode, zero errors) |
| Styling | Tailwind CSS 3 with custom design system |
| Icons | Lucide React |
| State | React Context + useReducer + localStorage |
| SEO | JSON-LD schemas, generateMetadata, generateStaticParams |
| Fonts | Google Fonts (Sora + DM Sans) via next/font |
| Images | next/image with WebP/AVIF optimization |
| Payment | Razorpay (webhook handler included) |
| Email | Resend / SendGrid (stub included in webhook) |
