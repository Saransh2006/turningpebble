"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/studioData";
import { DrawHairline, MaskedReveal } from "./MotionKit";
import ProjectBrowserPreview from "./ProjectBrowserPreview";

function StackingSheet({
  study,
  index,
  total,
  progress,
}: {
  study: CaseStudyItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: cardScroll } = useScroll({
    target: sheetRef,
    offset: ["start end", "end start"],
  });

  const mockupParallaxY = useTransform(cardScroll, [0, 1], [24, -24]);

  const targetScale = 1 - (total - 1 - index) * 0.04;
  const start = index / total;
  const end = Math.min(1, (index + 1) / total);
  const scale = useTransform(progress, [start, end], [1, targetScale]);
  const overlayOpacity = useTransform(progress, [start, end], [0, 0.2]);

  return (
    <div ref={sheetRef} className="sticky top-24 pb-10">
      <motion.article
        style={{
          scale,
          backgroundColor: study.bgHex,
          color: study.textHex,
        }}
        className="relative overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(0,0,0,0.45)] origin-top will-change-transform"
      >
        {/* Subtle dim overlay when stacked underneath */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#121211]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="font-mono text-xs font-bold tracking-[0.06em]"
                  style={{ color: study.accentHex }}
                >
                  {study.index}
                </span>
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      backgroundColor: study.chipBg,
                      color: study.chipText,
                    }}
                    className="rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="mt-6 font-display text-3xl sm:text-5xl font-extrabold leading-[0.98] tracking-[-0.04em]">
                {study.title}
              </h3>

              <p
                className="mt-5 text-base sm:text-lg leading-relaxed"
                style={{ color: study.mutedHex }}
              >
                {study.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: study.btnBg,
                  color: study.btnText,
                }}
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span
                className="font-mono text-xs"
                style={{ color: study.mutedHex }}
              >
                {study.domain}
              </span>
            </div>
          </div>

          {/* Right: Parallax + 3D Hover Tilt Mockup Frame */}
          <div className="lg:col-span-6 [perspective:1100px]">
            <motion.div
              style={{ y: mockupParallaxY }}
              whileHover={{ rotateX: 3, rotateY: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="will-change-transform"
            >
              <ProjectBrowserPreview
                study={study}
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="shadow-[0_28px_70px_rgba(0,0,0,0.38)]"
              />
            </motion.div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function StickyStackingWork() {
  const stackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-[#121211] py-12 md:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <DrawHairline className="mb-8 md:mb-12 bg-[#F2EDE4]/12" />

        {/* Editorial Header Row */}
        <div className="mb-8 md:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
              01 / SELECTED WORK
            </span>
            <MaskedReveal>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[0.94] text-[#F2EDE4]">
                Built to{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  convert.
                </span>
              </h2>
            </MaskedReveal>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#F2EDE4] underline decoration-[#F2EDE4]/30 underline-offset-4 transition-colors hover:text-[#E8451E] hover:decoration-[#E8451E]"
          >
            <span>View All Projects ↗</span>
          </Link>
        </div>

        {/* Sticky Stacking Sheets Container */}
        <div ref={stackRef} className="relative">
          {CASE_STUDIES.map((study, idx) => (
            <StackingSheet
              key={study.id}
              study={study}
              index={idx}
              total={CASE_STUDIES.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
