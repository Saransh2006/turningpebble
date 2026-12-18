"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);

  return (
    <main className="bg-[#121211] pt-16 pb-12 md:pt-32 md:pb-28 text-[#F2EDE4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Hero */}
        <div className="pb-8 md:pb-14">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
            01 / THE CREW &amp; ETHOS
          </span>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
            <div className="lg:col-span-8">
              <MaskedReveal immediate>
                <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#F2EDE4]">
                  Dedicated specialists.{" "}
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
        </div>

        <DrawHairline className="bg-[#F2EDE4]/12" />

        {/* Interactive Editorial Crew Roster */}
        <section>
          {CREW_ROSTER.map((member, idx) => {
            const active = hoveredMember === idx;
            return (
              <div
                key={member.name}
                onMouseEnter={() => setHoveredMember(idx)}
                onMouseLeave={() => setHoveredMember(null)}
                onClick={() =>
                  setHoveredMember((prev) => (prev === idx ? null : idx))
                }
                className="relative overflow-hidden py-6 md:py-12 px-2 sm:px-6 cursor-pointer"
              >
                {/* Smooth Color Reveal Sweep */}
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: member.accentHex,
                    transform: active ? "scaleY(1)" : "scaleY(0)",
                  }}
                  className="pointer-events-none absolute inset-0 origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />

                <div
                  style={{
                    color: active ? member.textOnAccent : "#F2EDE4",
                  }}
                  className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 transition-colors duration-200"
                >
                  <div className="lg:col-span-5 flex items-center gap-5">
                    <motion.span
                      animate={
                        active
                          ? { scale: 1.15, rotate: -8 }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      style={{
                        backgroundColor: active
                          ? member.textOnAccent === "#121211"
                            ? "rgba(18, 18, 17, 0.14)"
                            : "rgba(242, 237, 228, 0.18)"
                          : member.accentHex,
                        color: member.textOnAccent,
                      }}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                    >
                      {member.number}
                    </motion.span>

                    <div>
                      <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.05]">
                        {member.name}
                      </h2>
                      <p className="mt-2 font-mono text-xs uppercase tracking-[0.06em] opacity-80">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <span className="inline-block rounded-full border border-current/25 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em]">
                      {member.specialty}
                    </span>
                  </div>

                  <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed opacity-90">
                    {member.bio}
                  </p>
                </div>

                <div className="absolute inset-x-0 bottom-0">
                  <DrawHairline className="bg-[#F2EDE4]/12" />
                </div>
              </div>
            );
          })}
        </section>

        {/* How We Work — Interactive Horizontal Phase Rail */}
        <section className="mt-14 md:mt-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:gap-8 pb-6 md:pb-10">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E8451E]">
                02 / HOW WE WORK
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
                  viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="py-6 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-[#E8451E]" />
                    <span className="font-mono text-xs font-bold text-[#8F8A82]">
                      {phase.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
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
