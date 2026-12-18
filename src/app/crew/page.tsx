"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CREW_ROSTER } from "@/data/studioData";
import { DrawHairline, Magnetic, MaskedReveal } from "@/components/MotionKit";

const PHASES = [
  {
    number: "01",
    title: "Phase 1 Pilot",
    detail:
      "Start lean with a focused 50% deposit sprint—verify our speed and craft with zero blind risk.",
  },
  {
    number: "02",
    title: "Design & Build",
    detail:
      "Real Figma prototypes followed by clean, blazing-fast production code.",
  },
  {
    number: "03",
    title: "Zero-Dependency Handover",
    detail:
      "You get your own mobile admin dashboard plus a 1-hour walkthrough. You own the keys.",
  },
];

export default function CrewPage() {
  const [activeId, setActiveId] = useState<string>(CREW_ROSTER[0].id);
  const activeMember =
    CREW_ROSTER.find((member) => member.id === activeId) ?? CREW_ROSTER[0];

  return (
    <main className="bg-[#121211] pb-12 md:pb-24 text-[#F2EDE4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Hero */}
        <section className="pt-8 pb-8 md:pt-12 md:pb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
            THE CREW &amp; ETHOS
          </span>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
            <div className="lg:col-span-8">
              <MaskedReveal immediate>
                <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#F2EDE4]">
                  Real builders.{" "}
                  <span className="font-serif-accent italic font-normal text-[#E8451E]">
                    Zero
                  </span>{" "}
                  agency bloat.
                </h1>
              </MaskedReveal>
            </div>

            <p className="lg:col-span-4 text-base leading-relaxed text-[#8F8A82]">
              A focused, multi-disciplinary crew shipping faster and caring
              deeper than layered agencies. You work directly with the
              specialists designing and engineering your product.
            </p>
          </div>
        </section>

        <DrawHairline className="bg-[#F2EDE4]/12" />

        {/* Interactive Collective Stage */}
        <section className="pt-8 md:pt-10 pb-0 mb-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2EDE4]/45">
            Select or hover a builder
          </p>

          {/* Equal-Weight Name Cluster */}
          <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-4 md:gap-x-10 md:gap-y-5">
            {CREW_ROSTER.map((member) => {
              const isActive = member.id === activeMember.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveId(member.id)}
                  onFocus={() => setActiveId(member.id)}
                  onClick={() => setActiveId(member.id)}
                  className={`font-display text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight py-1.5 relative transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#F2EDE4]"
                      : "text-[#F2EDE4]/30 hover:text-[#F2EDE4]/75"
                  }`}
                >
                  <span>{member.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="crewActiveBar"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#E8451E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Editorial Detail Stage */}
          <div className="mt-8 md:mt-10 border-y border-[#F2EDE4]/15 py-8 md:py-12 min-h-[250px] md:min-h-[210px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMember.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 w-full items-start md:items-center"
              >
                <div className="md:col-span-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8451E]">
                    {activeMember.focus}
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold mt-2 text-[#F2EDE4]">
                    {activeMember.name}
                  </h2>
                  <p className="text-sm md:text-base text-[#F2EDE4]/70 mt-1">
                    {activeMember.role}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <p className="text-base md:text-lg text-[#F2EDE4]/85 leading-relaxed max-w-xl">
                    {activeMember.bio}
                  </p>

                  {activeMember.linkedin && (
                    <a
                      href={activeMember.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${activeMember.name} on LinkedIn`}
                      className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full border border-[#F2EDE4]/20 font-mono text-xs uppercase tracking-[0.14em] text-[#F2EDE4]/85 hover:border-[#E8451E] hover:text-[#F2EDE4] transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0"
                      >
                        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                      </svg>
                      <span>LinkedIn ↗</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* How We Work — Interactive Horizontal Phase Rail */}
        <section className="pt-10 pb-14 md:pt-14 md:pb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:gap-8 pb-6 md:pb-10">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E8451E]">
                HOW WE WORK
              </span>
              <MaskedReveal>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.96] text-[#F2EDE4]">
                  Three phases.{" "}
                  <span className="font-serif-accent italic font-normal text-[#E8451E]">
                    Zero
                  </span>{" "}
                  blind risk.
                </h2>
              </MaskedReveal>
            </div>

            <Magnetic strength={0.26}>
              <Link
                href="/start"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] px-6 py-3 font-display text-xs font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
              >
                <span>Start Your Phase 1 Pilot</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>

          {/* Animated Vermilion Top Bar Drawing Across on Viewport Entry */}
          <div className="relative mt-4">
            <div className="h-[2px] w-full bg-[#F2EDE4]/12 relative overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#E8451E]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F2EDE4]/12">
              {PHASES.map((phase, idx) => (
                <motion.div
                  key={phase.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-6 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-[#E8451E]" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#8F8A82]">
                    {phase.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
