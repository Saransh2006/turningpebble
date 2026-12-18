import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Pricing & Scope | TurningPebble Studio",
  },
  description:
    "Transparent base package pricing and custom-scoped web systems, zero-code dashboards, and brand identities—with full source ownership and Phase 1 Pilots.",
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
