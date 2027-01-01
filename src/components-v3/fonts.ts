import { Inter, Italiana } from "next/font/google";

export const displayFont = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-v3-display",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-v3-body",
  display: "swap",
});
