import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#d9e8ff",
          200: "#bcd4ff",
          300: "#8eb7ff",
          400: "#598eff",
          500: "#2e63f8",
          600: "#1a45ee",
          700: "#1333db",
          800: "#162ab1",
          900: "#18298c",
          950: "#131c55",
        },
        accent: {
          DEFAULT: "#f59e0b",
          50: "#fffbeb",
          100: "#fef3c7",
          500: "#f59e0b",
          600: "#d97706",
        },
        success: {
          DEFAULT: "#10b981",
          50: "#ecfdf5",
          100: "#d1fae5",
          500: "#10b981",
          600: "#059669",
        },
        danger: {
          DEFAULT: "#ef4444",
          50: "#fef2f2",
          500: "#ef4444",
          600: "#dc2626",
        },
      },
      boxShadow: {
        card: "0 4px 24px rgba(19,28,85,.08)",
        lifted: "0 8px 40px rgba(19,28,85,.14)",
        "lifted-lg": "0 16px 64px rgba(19,28,85,.18)",
        glow: "0 0 32px rgba(26,69,238,.25)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #131c55 0%, #1a45ee 45%, #1333db 70%, #131c55 100%)",
        "card-gradient":
          "linear-gradient(135deg, #eef5ff 0%, #dbeafe 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #1a45ee 0%, #131c55 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.3s ease forwards",
        "slide-in": "slideIn 0.3s ease forwards",
        ticker: "ticker 24s linear infinite",
        pulse: "pulse 2s ease-in-out infinite",
        "bounce-in": "bounceIn 0.7s cubic-bezier(.36,.07,.19,.97) both",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideIn: {
          from: { opacity: "0", transform: "translateX(-16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        bounceIn: {
          "0%": { transform: "scale(0)", opacity: "0" },
          "60%": { transform: "scale(1.15)" },
          "80%": { transform: "scale(0.95)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
