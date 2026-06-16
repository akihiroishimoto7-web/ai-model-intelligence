import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Anthropic-inspired warm palette: ivory base, clay accent, warm ink.
        canvas: {
          DEFAULT: "#F3EFE6", // warm ivory page background
          soft: "#F8F5EE",
          mist: "#EAE4D6", // deeper fill (hero, wells)
        },
        // surface for cards / raised elements (warm near-white)
        paper: {
          DEFAULT: "#FCFBF6",
          soft: "#F8F6EF",
        },
        ink: {
          DEFAULT: "#181712", // warm near-black
          muted: "#56524A",
          faint: "#8A8478",
        },
        line: {
          DEFAULT: "#E4DECF",
          strong: "#D2C9B5",
        },
        accent: {
          DEFAULT: "#BC5A38", // clay / book cloth
          dim: "#A24A2C",
          soft: "#F0E1D6",
        },
        // cool counterpoint for a touch of futurism (used sparingly)
        slate2: {
          DEFAULT: "#3C4A52",
          soft: "#E2E6E6",
        },
        signal: {
          pos: "#3F7D54",
          warn: "#9A6B1E",
          neg: "#B23F49",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "Hiragino Sans",
          "Hiragino Kaku Gothic ProN",
          "Yu Gothic",
          "YuGothic",
          "Meiryo",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        // Display serif: Fraunces for Latin, Shippori Mincho for Japanese
        // (per-glyph fallback handles the mix automatically).
        serif: [
          "Fraunces",
          "Shippori Mincho",
          "Hiragino Mincho ProN",
          "Yu Mincho",
          "YuMincho",
          "Georgia",
          "serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "SF Mono",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        tightish: "-0.015em",
        tight2: "-0.02em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(60,45,30,0.04), 0 1px 3px rgba(60,45,30,0.05)",
        "card-hover":
          "0 12px 32px rgba(60,45,30,0.10), 0 3px 8px rgba(60,45,30,0.06)",
        soft: "0 2px 14px rgba(60,45,30,0.06)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "drift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(0, -10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "drift": "drift 14s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
