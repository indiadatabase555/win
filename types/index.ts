// types/index.ts — Central type definitions for DigiWorld4U

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  subCategory?: string;
  brand: string;
  price: number;
  mrp: number;
  currency: string;
  badge?: string | null;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockQuantity: number;
  sku: string;
  description: string;
  shortDescription: string;
  features: string[];
  activationSteps: ActivationStep[];
  systemRequirements?: SystemRequirement[];
  licenseType: "OEM" | "Retail" | "Volume" | "Subscription";
  validity: string;
  devices: number;
  deliveryMethod: "Email" | "Physical" | "Both";
  deliveryTime: string;
  images: ProductImage[];
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  relatedProducts?: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory =
  | "windows"
  | "office"
  | "antivirus"
  | "adobe"
  | "autodesk"
  | "server"
  | "combo"
  | "utility";

export interface ProductImage {
  src: string;
  alt: string;
  isPrimary: boolean;
}

export interface ActivationStep {
  step: number;
  title: string;
  description: string;
  code?: string;
  warning?: string;
}

export interface SystemRequirement {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  date: string;
}

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  coupon: Coupon | null;
  updatedAt: string;
}

export interface Coupon {
  code: string;
  discount: number; // percentage 0–1
  label: string;
  minAmount?: number;
}

// Order Types
export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  customerEmail: string;
  customerName: string;
  customerPhone?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  deliveryStatus: "pending" | "sent" | "delivered";
  licenseKeys: LicenseKeyDelivery[];
  coupon?: Coupon;
  createdAt: string;
  updatedAt: string;
}

export interface LicenseKeyDelivery {
  productId: string;
  productName: string;
  key: string;
  deliveredAt?: string;
}

export type PaymentMethod = "upi" | "card" | "netbanking" | "wallet";

// Category Types
export interface CategoryMeta {
  slug: string;
  name: string;
  icon: string;
  description: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  color: string;
  subCategories: string[];
}

// Filter Types
export interface FilterState {
  brands: string[];
  validity: string[];
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: SortOption;
}

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "discount"
  | "rating"
  | "newest";

// SEO Types
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface JsonLdProduct {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  sku: string;
  image: string[];
  brand: { "@type": string; name: string };
  offers: JsonLdOffer;
  aggregateRating?: JsonLdRating;
  review?: JsonLdReview[];
}

export interface JsonLdOffer {
  "@type": string;
  url: string;
  priceCurrency: string;
  price: string;
  priceValidUntil: string;
  itemCondition: string;
  availability: string;
  seller: { "@type": string; name: string };
}

export interface JsonLdRating {
  "@type": string;
  ratingValue: string;
  reviewCount: string;
  bestRating: string;
  worstRating: string;
}

export interface JsonLdReview {
  "@type": string;
  reviewRating: { "@type": string; ratingValue: string; bestRating: string };
  author: { "@type": string; name: string };
  reviewBody: string;
}

// Webhook / API Types
export interface WebhookPayload {
  event: "payment.success" | "payment.failed" | "payment.refunded";
  orderId: string;
  amount: number;
  currency: string;
  paymentId: string;
  timestamp: string;
  metadata?: Record<string, string>;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Search
export interface SearchResult {
  products: Product[];
  total: number;
  query: string;
}
