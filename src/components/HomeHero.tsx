"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/studioData";
import { Magnetic } from "./MotionKit";
import ProjectBrowserPreview from "./ProjectBrowserPreview";

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: "spring" as const, stiffness: 320, damping: 26 };

function HeroStagePreview({ study }: { study: CaseStudyItem }) {
  const isHarsh = study.id === "harsh-mobiles";

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-5 sm:p-8 lg:p-10">
      {/* Top Bar Inside Stage */}
      <div className="flex items-center justify-between gap-3">
        <span
          style={{
            backgroundColor: isHarsh
              ? "rgba(4, 120, 87, 0.14)"
              : "rgba(18, 18, 17, 0.25)",
            color: isHarsh ? "#047857" : "#F2EDE4",
          }}
          className="rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] backdrop-blur-sm"
        >
          {study.domain}
        </span>

        <span
          style={{
            backgroundColor: isHarsh
              ? "#121211"
              : "rgba(242, 237, 228, 0.18)",
            color: "#F2EDE4",
          }}
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] backdrop-blur-sm"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: isHarsh ? "#10B981" : "#F2EDE4" }}
          />
          {study.heroStageTag}
        </span>
      </div>

      {/* Center Live Client Browser Screenshot */}
      <div className="my-auto py-3 flex items-center justify-center">
        <ProjectBrowserPreview
          study={study}
          priority
          sizes="(max-width: 1024px) 90vw, 52vw"
          className="max-w-xl shadow-[0_28px_80px_rgba(0,0,0,0.42)]"
        />
      </div>

      {/* Bottom Floating Glass Bar + 01/03 Progress Bar */}
      <div className="space-y-3">
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl px-4 py-3.5 backdrop-blur-md ${
            isHarsh
              ? "bg-[#121211] text-[#F2EDE4]"
              : "border border-[#F2EDE4]/20 bg-[#121211]/55 text-[#F2EDE4]"
          }`}
        >
          <p className="font-display text-sm sm:text-base font-bold tracking-[-0.02em]">
            {study.heroStageCaption}
          </p>

          <a
            href={study.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#F2EDE4] px-4 py-2 font-display text-xs font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
          >
            <span>Visit Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Subtle 01 / 03 Stage Progress Indicator */}
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-[10px] font-bold tracking-[0.08em]"
            style={{ color: isHarsh ? "#121211" : "#F2EDE4" }}
          >
            {study.index} / 0{CASE_STUDIES.length}
          </span>
          <div
            className={`h-[2px] flex-1 overflow-hidden rounded-full ${
              isHarsh ? "bg-[#121211]/20" : "bg-[#F2EDE4]/25"
            }`}
          >
            <motion.div
              key={study.id}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="h-full origin-left"
              style={{
                backgroundColor: isHarsh ? "#047857" : "#F2EDE4",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lockedByUser, setLockedByUser] = useState(false);

  const activeStudy = CASE_STUDIES[activeIndex];

  // Auto-cycle every 5.5s until the user interacts
  useEffect(() => {
    if (lockedByUser) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CASE_STUDIES.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [lockedByUser]);

  const selectProject = (idx: number) => {
    setLockedByUser(true);
    setActiveIndex(idx);
  };

  // Subtle mouse-tracked parallax depth on the right-hand showcase preview
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const parallaxY = useSpring(mouseY, { stiffness: 180, damping: 24 });

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 14);
    mouseY.set(ny * 14);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="relative flex min-h-0 lg:min-h-[calc(100vh-72px)] lg:items-center overflow-hidden bg-[#121211] pt-6 pb-10 md:pt-10 md:pb-12 lg:py-10 text-[#F2EDE4]">
      {/* Ultra-subtle ambient background glow shifting tint softly with active project */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeStudy.bgHex }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full opacity-[0.1] blur-[150px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* LEFT COLUMN (5 Cols): Sculptural Brand Anchor + Interactive Client Index */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7 lg:h-[76vh] lg:py-2">
            {/* Top Anchor: Sculptural Hero Logo + 1-Line Positioning Statement */}
            <div>
              <Image
                src="/turningpebble-logo.png"
                alt="TurningPebble Studio"
                width={792}
                height={350}
                priority
                className="h-14 md:h-20 w-auto brightness-0 invert opacity-95"
              />
              <h1 className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-snug tracking-[-0.03em] text-[#F2EDE4]">
                Web systems you{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  own.
                </span>{" "}
                Brands built to last.
              </h1>
            </div>

            {/* Mobile (< lg): Compact Horizontal Tappable Project Selector Pills */}
            <div className="flex flex-wrap gap-2 lg:hidden">
              {CASE_STUDIES.map((study, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => selectProject(idx)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                      isActive
                        ? "border-[#F2EDE4] bg-[#F2EDE4] text-[#121211]"
                        : "border-[#F2EDE4]/15 bg-[#1C1B19] text-[#F2EDE4]/70"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: study.heroDotHex }}
                    />
                    <span>
                      {study.index} {study.shortName.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop (lg+): Live Interactive Project Index (01 to 03) */}
            <div
              className="hidden lg:block border-b border-[#F2EDE4]/12"
              role="listbox"
              aria-label="Featured Client Projects"
            >
              {CASE_STUDIES.map((study, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={study.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => selectProject(idx)}
                    onClick={() => selectProject(idx)}
                    className="w-full border-t border-[#F2EDE4]/12 py-5 text-left focus:outline-none"
                  >
                    <motion.div
                      animate={{
                        x: isActive ? 10 : 0,
                        opacity: isActive ? 1 : 0.4,
                      }}
                      transition={SPRING}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-bold text-[#8F8A82]">
                          {study.index}
                        </span>
                        <div>
                          <span className="block font-display text-2xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
                            {study.shortName}
                          </span>
                          <span className="mt-0.5 block font-mono text-[11px] text-[#8F8A82]">
                            {study.heroRole}
                          </span>
                        </div>
                      </div>

                      {/* Pulsing Color Dot matching Active Project Palette */}
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        {isActive && (
                          <span
                            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                            style={{ backgroundColor: study.heroDotHex }}
                          />
                        )}
                        <span
                          className="relative inline-flex h-2.5 w-2.5 rounded-full transition-opacity"
                          style={{
                            backgroundColor: isActive
                              ? study.heroDotHex
                              : "rgba(242, 237, 228, 0.25)",
                          }}
                        />
                      </span>
                    </motion.div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Action Row */}
            <div className="flex flex-wrap items-center gap-5">
              <Magnetic strength={0.26}>
                <Link
                  href="/start"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] px-6 py-3.5 font-display text-sm font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
                >
                  <span>Start a Project ↗</span>
                </Link>
              </Magnetic>

              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#F2EDE4]/80 transition-colors hover:text-[#F2EDE4]"
              >
                <span>Try Zero-Code Demo →</span>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN (7 Cols): Full-Height Interactive Showcase Stage */}
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              className="relative h-[320px] sm:h-[420px] lg:h-[76vh] w-full overflow-hidden rounded-2xl bg-[#1C1B19]"
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeStudy.id}
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  style={{ backgroundColor: activeStudy.bgHex }}
                  className="absolute inset-0 will-change-[clip-path]"
                >
                  <motion.div
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    style={{ x: parallaxX, y: parallaxY }}
                    className="h-full w-full will-change-transform"
                  >
                    <HeroStagePreview study={activeStudy} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
