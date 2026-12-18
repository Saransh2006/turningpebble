"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import {
  PRICING_TRACKS,
  SCOPE_DRIVERS,
  STUDIO_FAQS,
} from "@/data/studioData";
import { DrawHairline, Magnetic, MaskedReveal } from "@/components/MotionKit";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="bg-[#121211] text-[#F2EDE4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Hero Header */}
        <section className="pt-8 pb-8 md:pt-12 md:pb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
            PRICING &amp; SCOPE
          </span>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8">
            <div className="lg:col-span-8">
              <MaskedReveal immediate>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.75rem] font-extrabold leading-[0.94] tracking-[-0.04em] text-[#F2EDE4]">
                  Transparent starting point.{" "}
                  <span className="font-serif-accent italic font-normal text-[#E8451E]">
                    Custom
                  </span>{" "}
                  when you need more.
                </h1>
              </MaskedReveal>
            </div>

            <p className="lg:col-span-4 text-base leading-relaxed text-[#8F8A82]">
              Start with a clear base package for fast launches, or scope a
              tailored build for custom workflows, owner dashboards, and brand
              systems.
            </p>
          </div>
        </section>

        <DrawHairline className="bg-[#F2EDE4]/12" />

        {/* 2-Column Architectural Split */}
        <section className="pt-8 pb-10 md:pt-12 md:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#F2EDE4]/15 border border-[#F2EDE4]/15">
            {PRICING_TRACKS.map((track) => (
              <div
                key={track.id}
                className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                  track.featured ? "bg-[#161413]" : "bg-[#121211]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                        track.featured
                          ? "border-[#E8451E]/45 bg-[#E8451E]/12 text-[#E8451E]"
                          : "border-[#F2EDE4]/20 text-[#F2EDE4]/75"
                      }`}
                    >
                      {track.badge}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#F2EDE4]/12 bg-[#1C1B19] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8F8A82]">
                      {track.timeline}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
                    {track.title}
                  </h2>

                  <div className="mt-4">
                    {track.pricePrefix && (
                      <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2EDE4]/65">
                        {track.pricePrefix}
                      </p>
                    )}
                    <p className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#F2EDE4]">
                      {track.price}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F2EDE4]/55">
                      {track.priceNote}
                    </p>
                  </div>

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F2EDE4]/80">
                    {track.bestFor}
                  </p>

                  <div className="my-6 h-px w-full bg-[#F2EDE4]/12" />

                  <ul className="space-y-3">
                    {track.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#F2EDE4]/85"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E8451E]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Magnetic strength={0.2} className="w-full sm:w-auto">
                    <Link
                      href={track.href}
                      className={`inline-flex w-full sm:w-auto items-center justify-center rounded-full px-7 py-3.5 font-display text-sm font-bold transition-colors ${
                        track.featured
                          ? "bg-[#E8451E] text-[#F2EDE4] hover:bg-[#F2EDE4] hover:text-[#121211]"
                          : "bg-[#F2EDE4] text-[#121211] hover:bg-[#E8451E] hover:text-[#F2EDE4]"
                      }`}
                    >
                      {track.ctaLabel}
                    </Link>
                  </Magnetic>
                </div>
              </div>
            ))}
          </div>

          {/* Scope Drivers Strip */}
          <div className="mt-10 md:mt-12">
            <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F8A82]">
              WHAT SHAPES CUSTOM SCOPE
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#F2EDE4]/12 border border-[#F2EDE4]/12">
              {SCOPE_DRIVERS.map((driver) => (
                <div key={driver.title} className="bg-[#121211] p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#F2EDE4]">
                    {driver.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#8F8A82]">
                    {driver.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DrawHairline className="bg-[#F2EDE4]/12" />

        {/* Interactive FAQ Accordion */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-24">
          <div className="mb-8 md:mb-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E8451E]">
              QUESTIONS &amp; CLARITY
            </span>
            <MaskedReveal>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F2EDE4]">
                Everything you&apos;d ask before{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  kicking off.
                </span>
              </h2>
            </MaskedReveal>
          </div>

          <div className="border-y border-[#F2EDE4]/12 divide-y divide-[#F2EDE4]/12">
            {STUDIO_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-5 md:py-6 text-left cursor-pointer group"
                  >
                    <span className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#F2EDE4] transition-colors group-hover:text-[#F2EDE4]/85">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[#E8451E]"
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 max-w-3xl text-sm sm:text-base leading-relaxed text-[#8F8A82]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
