import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/data/studioData";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TurningPebble Studio — Web Systems & Brand Engineering",
    template: "%s | TurningPebble Studio",
  },
  description:
    "High-speed websites, zero-code admin dashboards, and commercial brand identities engineered for ambitious businesses—with zero maintenance hostages.",
  keywords: [
    "TurningPebble Studio",
    "web development agency",
    "custom e-commerce",
    "zero-code admin dashboard",
    "brand identity design",
    "Next.js studio",
  ],
  openGraph: {
    type: "website",
    siteName: "TurningPebble Studio",
    locale: "en_IN",
    title: "TurningPebble Studio — Web Systems You Actually Own",
    description:
      "Blazing-fast storefronts, zero-code owner dashboards, and bold brand identities. Built to convert.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TurningPebble Studio",
    description: "Web systems you actually own. Brands built to last.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#121211",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable} dark`}
    >
      <body className="bg-[#121211] text-[#F2EDE4] font-sans antialiased selection:bg-[#F2EDE4] selection:text-[#121211] overflow-x-hidden">
        {/* Subtle Fixed Tactile Paper Grain */}
        <div
          aria-hidden="true"
          className="tp-paper-grain pointer-events-none fixed inset-0 z-[95] opacity-[0.04]"
        />
        <Navbar />
        <div className="min-h-screen">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
