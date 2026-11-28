import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Wix_Madefor_Display,
  Wix_Madefor_Text,
} from "next/font/google";
import { CinematicMotion } from "@/components/CinematicMotion";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const wixDisplay = Wix_Madefor_Display({
  subsets: ["latin"],
  variable: "--font-wix-display",
  display: "swap",
  adjustFontFallback: false,
});

const wixText = Wix_Madefor_Text({
  subsets: ["latin"],
  variable: "--font-wix-text",
  display: "swap",
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f121b",
};

export const metadata: Metadata = {
  title: "Sohham Choudhary: Aspiring AI Engineer · Data, AI & Software",
  description:
    "Personal portfolio of Sohham Choudhary — Aspiring AI Engineer and Data Science & AI student at IIM Sambalpur, looking for opportunities in software, data, and AI/ML internships.",
  metadataBase: new URL("https://sohhamchoudhary.dev"),
  keywords: [
    "Sohham Choudhary",
    "Data Science",
    "Artificial Intelligence",
    "IIM Sambalpur",
    "Reddit Community Intelligence",
    "SalesMindAI",
    "Machine Learning",
    "Full-Stack Engineering",
  ],
  authors: [{ name: "Sohham Choudhary" }],
  openGraph: {
    title: "Sohham Choudhary: Data, AI & Software Portfolio",
    description:
      "Selected builds, interactive experiments, and production AI systems by Sohham Choudhary.",
    type: "website",
    locale: "en_US",
    siteName: "Sohham Choudhary",
    images: [
      {
        url: "/screens/rci-studio.png",
        width: 1440,
        height: 900,
        alt: "Reddit Community Intelligence Studio and SalesMindAI portfolio showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sohham Choudhary: Data, AI & Software Portfolio",
    description:
      "Data Science and AI student at IIM Sambalpur building applied NLP systems and full-stack AI tools.",
    images: ["/screens/rci-studio.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${wixDisplay.variable} ${wixText.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <CinematicMotion>{children}</CinematicMotion>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
