import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // 画面の色は藍一色。ほかの色相は「企業」を表すときだけ使う（lib/colors.ts）。
      colors: {
        canvas: { DEFAULT: "#EDF1F5", soft: "#F5F8FA", mist: "#DFE6EE" },
        paper: { DEFAULT: "#FFFFFF", soft: "#F7F9FB" },
        ink: { DEFAULT: "#111A40", muted: "#424C70", faint: "#5F6A89" },
        line: { DEFAULT: "#CFD8E3", strong: "#A9B5C8" },
        accent: { DEFAULT: "#2B3FB4", dim: "#1D2B85", soft: "#DAE1F7" },
        night: { DEFAULT: "#121B48", line: "#33407A", muted: "#AEB9DE" },
        signal: { pos: "#2B3FB4", warn: "#424C70", neg: "#B4233A" },
      },
      fontFamily: {
        sans: ["Zen Kaku Gothic New", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "system-ui", "sans-serif"],
        // 数字と計器の目盛り。細長い字形で、桁の多い数値を大きく置ける。
        num: ["Barlow Condensed", "Zen Kaku Gothic New", "Arial Narrow", "sans-serif"],
      },
      letterSpacing: {
        tightish: "-0.015em",
        tight2: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
