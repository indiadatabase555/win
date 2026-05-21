// app/sitemap.xml/route.ts — Dynamic sitemap index + split sitemaps
import { NextResponse } from "next/server";
import { PRODUCTS, CATEGORY_META } from "@/lib/products";
import { getSiteUrl } from "@/lib/utils";

const BASE = getSiteUrl();
const TODAY = new Date().toISOString().split("T")[0];

function url(
  loc: string,
  opts: { changefreq?: string; priority?: string; lastmod?: string } = {}
) {
  return `  <url>
    <loc>${BASE}${loc}</loc>
    <lastmod>${opts.lastmod ?? TODAY}</lastmod>
    <changefreq>${opts.changefreq ?? "weekly"}</changefreq>
    <priority>${opts.priority ?? "0.8"}</priority>
  </url>`;
}

// ── Sitemap index ───────────────────────────────────────────────────────────
export async function GET(req: Request) {
  const { pathname } = new URL(req.url);

  // Serve split sitemaps when requested explicitly
  if (pathname.includes("pages"))    return sitemapPages();
  if (pathname.includes("products")) return sitemapProducts();
  if (pathname.includes("categories")) return sitemapCategories();

  // Default: return sitemap index
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE}/sitemap.xml?type=pages</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/sitemap.xml?type=products</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE}/sitemap.xml?type=categories</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

// ── Static pages sitemap ────────────────────────────────────────────────────
function sitemapPages() {
  const pages = [
    { loc: "/",         priority: "1.0", changefreq: "daily" },
    { loc: "/shop",     priority: "0.9", changefreq: "daily" },
    { loc: "/about",    priority: "0.6", changefreq: "monthly" },
    { loc: "/contact",  priority: "0.6", changefreq: "monthly" },
    { loc: "/privacy-policy",             priority: "0.3", changefreq: "yearly" },
    { loc: "/terms",                      priority: "0.3", changefreq: "yearly" },
    { loc: "/returns",                    priority: "0.4", changefreq: "yearly" },
    { loc: "/shipping",                   priority: "0.3", changefreq: "yearly" },
    { loc: "/guides/windows-activation",  priority: "0.7", changefreq: "monthly" },
    { loc: "/guides/office-installation", priority: "0.7", changefreq: "monthly" },
    { loc: "/guides/office-365",          priority: "0.7", changefreq: "monthly" },
    { loc: "/guides/office-mac",          priority: "0.7", changefreq: "monthly" },
    { loc: "/guides/antivirus-setup",     priority: "0.7", changefreq: "monthly" },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => url(p.loc, p)).join("\n")}
</urlset>`;

  return xmlResponse(xml);
}

// ── Product pages sitemap ────────────────────────────────────────────────────
function sitemapProducts() {
  const entries = PRODUCTS.map((p) =>
    url(`/product/${p.slug}`, {
      priority: "0.9",
      changefreq: "weekly",
      lastmod: p.updatedAt.split("T")[0],
    })
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>`;

  return xmlResponse(xml);
}

// ── Category pages sitemap ───────────────────────────────────────────────────
function sitemapCategories() {
  const entries = Object.keys(CATEGORY_META)
    .map((slug) => url(`/product-category/${slug}`, { priority: "0.8", changefreq: "weekly" }))
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;

  return xmlResponse(xml);
}

function xmlResponse(xml: string) {
  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
