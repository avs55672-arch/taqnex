import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { RevealFallback } from "@/components/motion/reveal-fallback";
import "./globals.css";

const inter = localFont({
  variable: "--font-inter",
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});

const interTight = localFont({
  variable: "--font-inter-tight",
  src: "./fonts/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});

const fraunces = localFont({
  variable: "--font-fraunces",
  src: "./fonts/fraunces-latin-wght-italic.woff2",
  weight: "100 900",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.taqnex.com"),
  title: "TAQNEX | Social Media Marketing Agency",
  description:
    "TAQNEX turns followers into customers with social media strategy, scroll-stopping content, page management and performance ads.",
  openGraph: {
    title: "TAQNEX | Social Media Marketing Agency",
    description:
      "Strategy, content, page management and paid ads from one coordinated team. 18 real case studies inside.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fcfcfd",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${fraunces.variable}`}>
      <body>
        <div aria-hidden className="scroll-progress" />
        <RevealFallback />
        {children}
      </body>
    </html>
  );
}
