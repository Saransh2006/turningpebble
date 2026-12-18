import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zero-Code Live Demo",
  description:
    "Test TurningPebble Studio's zero-code owner dashboard in real time. Edit product titles, prices, stock, and storefront accents with zero developer fees.",
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
