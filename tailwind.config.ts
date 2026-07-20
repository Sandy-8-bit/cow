import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7EFDD", // parchment / wheat background
        hide: "#6B4A32", // cowhide brown — headings, primary text
        clay: "#B5652D", // terracotta accent — links, outline buttons
        turmeric: "#E8A33D", // reserved for CTAs + the feed-meter fill
        banyan: "#4B6043", // leaf green — success/impact states
        brass: "#C9A227", // temple brass — dividers, the medallion ring
        ink: "#2E241C", // body copy on light surfaces
        milk: "#FFFBF2", // card surfaces — never pure white
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-karla)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      backgroundImage: {
        grain:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
