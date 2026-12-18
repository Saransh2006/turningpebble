import React from "react";
import HomeHero from "@/components/HomeHero";
import ManifestoSection from "@/components/ManifestoSection";
import StickyStackingWork from "@/components/StickyStackingWork";
import HoverSweepCapabilities from "@/components/HoverSweepCapabilities";
import DemoTeaserBand from "@/components/DemoTeaserBand";
import VelocityMarqueeAndTeaser from "@/components/VelocityMarqueeAndTeaser";

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <ManifestoSection />
      <StickyStackingWork />
      <HoverSweepCapabilities />
      <DemoTeaserBand />
      <VelocityMarqueeAndTeaser />
    </main>
  );
}
