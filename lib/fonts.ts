import { Inter, Plus_Jakarta_Sans } from "next/font/google";

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

/** Rounded geometric sans for the luxbit wordmark (navbar / brand moments). */
export const luxbitBrand = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  preload: false,
});
