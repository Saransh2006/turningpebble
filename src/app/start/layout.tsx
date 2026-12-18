import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Scope your website, zero-code dashboard, or brand identity in 30 seconds and send your brief directly via WhatsApp or email.",
};

export default function StartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
