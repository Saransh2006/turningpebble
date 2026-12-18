"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES_DATA, type CaseCategory } from "@/data/studioData";
import { DrawHairline, MaskedReveal } from "./MotionKit";

const SPRING = { type: "spring" as const, stiffness: 320, damping: 24 };

export default function HoverSweepCapabilities() {
  const [activeTab, setActiveTab] = useState<CaseCategory>("Systems");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const rows = CAPABILITIES_DATA[activeTab];

  return (
    <section className="bg-[#121211] py-12 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <DrawHairline className="mb-8 md:mb-12 bg-[#F2EDE4]/12" />

        {/* Header + layoutId Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:gap-8 pb-8 md:pb-12">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
              02 / WHAT WE DO
            </span>
            <MaskedReveal>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[0.94] text-[#F2EDE4]">
                Crafted to{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  scale.
                </span>
              </h2>
            </MaskedReveal>
          </div>

          <div
            role="tablist"
            aria-label="Capabilities"
            className="inline-flex self-start sm:self-end items-center gap-2 rounded-full border border-[#F2EDE4]/12 bg-[#1C1B19] p-1.5"
          >
            {(["Systems", "Identity"] as const).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab);
                    setHoveredIdx(null);
                  }}
                  className={`relative rounded-full px-6 py-2 font-display text-sm font-bold transition-colors duration-200 ${
                    active
                      ? "text-[#121211]"
                      : "text-[#8F8A82] hover:text-[#F2EDE4]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="what-we-do-pill"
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

        <DrawHairline className="bg-[#F2EDE4]/12" />

        {/* Full-Width Editorial Horizontal Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {rows.map((row, idx) => {
              const isHovered = hoveredIdx === idx;
              return (
                <div
                  key={`${activeTab}-${row.index}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() =>
                    setHoveredIdx((prev) => (prev === idx ? null : idx))
                  }
                  className="group relative overflow-hidden py-6 md:py-10 px-2 sm:px-6 cursor-pointer"
                >
                  {/* Bottom-to-Top Color Sweep Fill */}
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundColor: row.sweepHex,
                      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
                    }}
                    className="pointer-events-none absolute inset-0 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />

                  <div
                    style={{
                      color: isHovered ? row.sweepTextHex : "#F2EDE4",
                    }}
                    className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-8 transition-colors duration-200"
                  >
                    {/* Index + Oversized Title */}
                    <div className="lg:col-span-6 flex items-baseline gap-5">
                      <span className="font-mono text-xs font-bold tracking-[0.06em] opacity-60">
                        {row.index}
                      </span>
                      <h3
                        className={`font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] transition-transform duration-300 ease-out ${
                          isHovered ? "translate-x-2 sm:translate-x-3" : ""
                        }`}
                      >
                        {row.title}
                      </h3>
                    </div>

                    {/* Description + Tag */}
                    <div className="lg:col-span-5 flex flex-col gap-1.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] opacity-75">
                        {row.tag}
                      </span>
                      <p className="text-sm sm:text-base leading-relaxed opacity-85">
                        {row.description}
                      </p>
                    </div>

                    {/* Rotating Arrow */}
                    <div className="lg:col-span-1 flex justify-end">
                      <ArrowUpRight
                        className={`h-6 w-6 transition-transform duration-300 ${
                          isHovered ? "rotate-45 scale-110" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Animated Hairline Divider */}
                  <div className="absolute inset-x-0 bottom-0">
                    <DrawHairline className="bg-[#F2EDE4]/12" />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
