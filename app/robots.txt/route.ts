// app/robots.txt/route.ts — Dynamic robots.txt
import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/utils";

export async function GET() {
  const BASE = getSiteUrl();

  const content = `# DigiWorld4U — robots.txt
# Generated dynamically by Next.js Route Handler

User-agent: *
Allow: /

# Block transactional / account utility pages (preserve crawl budget)
Disallow: /cart
Disallow: /cart/
Disallow: /checkout
Disallow: /checkout/
Disallow: /order-confirmation
Disallow: /account
Disallow: /account/
Disallow: /api/
Disallow: /get-cid
Disallow: /get-cid/
Disallow: /get-cid-logs/
Disallow: /maintenance
Disallow: /_next/
Disallow: /static/

# Block search result pages with empty queries
Disallow: /search?q=
Disallow: /shop?sort=
Disallow: /shop?filter=

# Allow important assets
Allow: /_next/static/
Allow: /images/

# Crawl-delay for polite bots
Crawl-delay: 1

# Sitemap locations
Sitemap: ${BASE}/sitemap.xml
Sitemap: ${BASE}/sitemap.xml?type=pages
Sitemap: ${BASE}/sitemap.xml?type=products
Sitemap: ${BASE}/sitemap.xml?type=categories
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
