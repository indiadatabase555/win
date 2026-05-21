// app/opengraph-image.tsx — Root OG image using Next.js ImageResponse
import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/products";

export const runtime = "edge";
export const alt = `${SITE_CONFIG.name} – Genuine Software Licenses at Best Price`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #131c55 0%, #1a45ee 50%, #131c55 100%)",
          fontFamily: "system-ui, sans-serif",
          padding: "60px",
        }}
      >
        {/* Logo area */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#1a45ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              color: "white",
              fontWeight: 800,
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          >
            D
          </div>
          <span
            style={{
              fontSize: 48,
              fontWeight: 800,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            DigiWorld4U
          </span>
        </div>

        {/* Tagline */}
        <h1
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "white",
            textAlign: "center",
            margin: "0 0 20px",
            lineHeight: 1.2,
            maxWidth: 900,
          }}
        >
          Genuine Software Licenses at Best Price
        </h1>

        <p
          style={{
            fontSize: 24,
            color: "rgba(191, 219, 254, 0.9)",
            textAlign: "center",
            margin: "0 0 40px",
            maxWidth: 700,
          }}
        >
          Windows · MS Office · Antivirus · Adobe · Autodesk
        </p>

        {/* Trust badges */}
        <div style={{ display: "flex", gap: "20px" }}>
          {["⚡ Instant Delivery", "🛡️ 100% Genuine", "🇮🇳 50,000+ Customers"].map(
            (badge) => (
              <div
                key={badge}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: 99,
                  padding: "8px 20px",
                  fontSize: 18,
                  color: "white",
                  fontWeight: 600,
                }}
              >
                {badge}
              </div>
            )
          )}
        </div>

        {/* URL */}
        <p
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 18,
            color: "rgba(191,219,254,0.6)",
          }}
        >
          digiworld4u.in
        </p>
      </div>
    ),
    { ...size }
  );
}
