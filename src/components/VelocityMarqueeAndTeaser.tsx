"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { DrawHairline } from "./MotionKit";

const PHRASES = [
  "SYSTEMS YOU OWN",
  "BRANDS WITH ENERGY",
  "ZERO MAINTENANCE HOSTAGES",
  "PHASE 1 PILOTS",
];

export default function VelocityMarqueeAndTeaser() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const xRowOne = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const xRowTwo = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#121211]"
    >
      <DrawHairline className="bg-[#F2EDE4]/12" />

      {/* Dual-Row Scroll-Reactive Velocity Marquee */}
      <div className="py-8 md:py-14 space-y-3 md:space-y-4">
        <motion.div
          style={{ x: xRowOne }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2].map((dup) => (
            <div key={dup} className="flex items-center">
              {PHRASES.map((phrase) => (
                <div key={`r1-${dup}-${phrase}`} className="flex items-center">
                  <span className="px-6 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
                    {phrase}
                  </span>
                  <span className="text-2xl text-[#E8451E]" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>

        <motion.div
          style={{ x: xRowTwo }}
          className="flex items-center whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2].map((dup) => (
            <div key={dup} className="flex items-center">
              {[...PHRASES].reverse().map((phrase) => (
                <div key={`r2-${dup}-${phrase}`} className="flex items-center">
                  <span className="px-6 font-serif-accent italic text-3xl sm:text-5xl text-[#8F8A82]">
                    {phrase}
                  </span>
                  <span className="text-2xl text-[#F2EDE4]/40" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <DrawHairline className="bg-[#F2EDE4]/12" />

      {/* Clean 1-Row Editorial Crew Teaser */}
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-20 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#F2EDE4]">
            Want to see the specialists behind TurningPebble?
          </p>

          <Link
            href="/crew"
            className="group inline-flex items-center gap-3 self-start md:self-auto font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#F2EDE4] transition-all duration-200 hover:translate-x-2 hover:text-[#E8451E]"
          >
            <span>Meet the Crew</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
