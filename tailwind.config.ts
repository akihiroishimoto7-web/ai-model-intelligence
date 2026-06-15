import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Apple-like light palette: white base, soft grays, restrained blue.
        canvas: {
          DEFAULT: "#ffffff",
          soft: "#fafafa",
          mist: "#f5f5f7", // Apple signature light gray
        },
        ink: {
          DEFAULT: "#1d1d1f", // Apple near-black
          muted: "#6e6e73",
          faint: "#86868b",
        },
        line: {
          DEFAULT: "#e8e8ed",
          strong: "#d2d2d7",
        },
        accent: {
          DEFAULT: "#0071e3", // Apple blue
          dim: "#0066cc",
          soft: "#e8f1fd",
        },
        signal: {
          pos: "#1d8a52",
          warn: "#9a6700",
          neg: "#c4304b",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "SF Pro JP",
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
        card: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.03)",
        "card-hover":
          "0 8px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)",
        soft: "0 2px 12px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
