"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/studioData";
import CaseStudyDrawer from "@/components/CaseStudyDrawer";
import { DrawHairline, MaskedReveal } from "@/components/MotionKit";
import ProjectBrowserPreview from "@/components/ProjectBrowserPreview";

type FilterOption = "All" | "Systems" | "Identity";

const FILTERS: FilterOption[] = ["All", "Systems", "Identity"];
const SPRING = { type: "spring" as const, stiffness: 320, damping: 24 };

export default function WorkPage() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudyItem | null>(null);

  const filtered =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === filter);

  return (
    <main className="bg-[#121211] pt-16 pb-12 md:pt-32 md:pb-28 text-[#F2EDE4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Hero */}
        <div className="pb-8 md:pb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
            01 / PORTFOLIO ARCHIVE
          </span>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8">
            <MaskedReveal immediate>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#F2EDE4]">
                Real work.{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  Live
                </span>{" "}
                in the wild.
              </h1>
            </MaskedReveal>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter Work"
              className="inline-flex self-start lg:self-end items-center gap-1.5 rounded-full border border-[#F2EDE4]/12 bg-[#1C1B19] p-1.5"
            >
              {FILTERS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab)}
                    className={`relative rounded-full px-5 py-2 font-display text-xs sm:text-sm font-bold transition-colors ${
                      active
                        ? "text-[#121211]"
                        : "text-[#8F8A82] hover:text-[#F2EDE4]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={SPRING}
                        className="absolute inset-0 rounded-full bg-[#F2EDE4]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <DrawHairline className="bg-[#F2EDE4]/12" />

        {/* Asymmetric 12-Column Editorial Portfolio Layout */}
        <div className="mt-8 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          {filtered.map((study, idx) => {
            const spanClass = idx === 0 ? "lg:col-span-12" : "lg:col-span-6";
            return (
              <motion.article
                key={study.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={SPRING}
                style={{
                  backgroundColor: study.bgHex,
                  color: study.textHex,
                }}
                onClick={() => setActiveStudy(study)}
                className={`${spanClass} group cursor-pointer overflow-hidden rounded-[2rem] p-7 sm:p-10 transition-transform duration-300 hover:-translate-y-1`}
              >
                <div
                  className={`grid gap-8 ${
                    idx === 0
                      ? "grid-cols-1 lg:grid-cols-12 items-center"
                      : "grid-cols-1"
                  }`}
                >
                  <div className={idx === 0 ? "lg:col-span-6" : ""}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono text-xs font-bold"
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
                            className="rounded-full px-3 py-1 font-mono text-[11px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span
                        className="font-mono text-xs"
                        style={{ color: study.mutedHex }}
                      >
                        {study.domain}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-3xl sm:text-5xl font-extrabold leading-[0.96] tracking-[-0.04em]">
                      {study.title}
                    </h2>

                    <p
                      className="mt-4 text-base leading-relaxed"
                      style={{ color: study.mutedHex }}
                    >
                      {study.summary}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStudy(study);
                        }}
                        style={{
                          backgroundColor: study.btnBg,
                          color: study.btnText,
                        }}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-bold transition-transform group-hover:scale-[1.03]"
                      >
                        <span>Read Breakdown</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={study.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-xs underline underline-offset-4 opacity-85 hover:opacity-100"
                      >
                        Visit {study.domain} ↗
                      </a>
                    </div>
                  </div>

                  {/* Live Client Browser Screenshot */}
                  <div className={idx === 0 ? "lg:col-span-6" : ""}>
                    <ProjectBrowserPreview
                      study={study}
                      hoverZoom
                      sizes={
                        idx === 0
                          ? "(max-width: 1024px) 92vw, 46vw"
                          : "(max-width: 1024px) 92vw, 42vw"
                      }
                      className="transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* Identity Filter Showcase */}
          {filter === "Identity" && (
            <div className="lg:col-span-6 rounded-[2rem] bg-[#EAE4D7] p-8 sm:p-10 text-[#121211] flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#E8451E]">
                  IDENTITY DIVISION
                </span>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.0]">
                  Brand systems, 3D packaging &amp; Figma prototypes crafted to
                  stand out.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#121211]/80">
                  Our Brand &amp; UI Designers pair visual craft with our
                  Systems engineers so your brand looks unmistakable on every
                  shelf and screen.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  href="/crew"
                  className="inline-flex items-center gap-2 rounded-full bg-[#121211] px-6 py-3 font-display text-xs font-bold text-[#F2EDE4]"
                >
                  <span>See How Identity Works</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* "Next Case Study? Let's build yours →" Tile */}
          <Link
            href="/start"
            className="lg:col-span-12 group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[2rem] border border-[#F2EDE4]/12 bg-[#1C1B19] p-8 sm:p-12 text-[#F2EDE4] transition-colors duration-200 hover:bg-[#F2EDE4] hover:text-[#121211]"
          >
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#E8451E]">
                YOUR TURN
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.98]">
                Next Case Study?{" "}
                <span className="font-serif-accent italic font-normal">
                  Let&apos;s build yours →
                </span>
              </h2>
            </div>
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F2EDE4] text-[#121211] transition-all duration-300 group-hover:translate-x-2 group-hover:bg-[#E8451E] group-hover:text-[#F2EDE4]">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>

      {/* Slide-over Case Study Drawer */}
      <CaseStudyDrawer
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </main>
  );
}
