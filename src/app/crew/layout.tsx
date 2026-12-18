import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Crew & Ethos",
  description:
    "Meet our multi-disciplinary specialists across creative direction, brand & UI design, frontend motion, and backend systems engineering.",
};

export default function CrewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
