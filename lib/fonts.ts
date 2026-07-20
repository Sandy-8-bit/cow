import { Fraunces, Karla, Space_Mono } from "next/font/google";

// Display face — used sparingly, for the headline and the medallion ring text.
export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

// Body face — sets, labels, buttons, paragraph copy.
export const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-karla",
  display: "swap",
});

// Utility face — reserved for the ledger-style eyebrow tag.
export const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});
