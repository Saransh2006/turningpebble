"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LiveSandbox from "@/components/LiveSandbox";
import { DrawHairline, Magnetic, MaskedReveal } from "@/components/MotionKit";

export default function DemoPage() {
  return (
    <main className="bg-[#121211] pt-16 pb-12 md:pt-32 md:pb-28 text-[#F2EDE4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Header */}
        <div className="pb-8 md:pb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#8F8A82]">
            01 / ZERO-CODE DEMO
          </span>

          <div className="mt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8">
            <MaskedReveal immediate>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#F2EDE4]">
                Try the controls.{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  Keep the keys.
                </span>
              </h1>
            </MaskedReveal>

            <Magnetic strength={0.28}>
              <Link
                href="/start"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] px-7 py-4 font-display text-sm font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
              >
                <span>Build Yours in Phase 1</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
          </div>
        </div>

        <DrawHairline className="mb-8 md:mb-12 bg-[#F2EDE4]/12" />

        {/* Full Interactive Sandbox */}
        <LiveSandbox />
      </div>
    </main>
  );
}
