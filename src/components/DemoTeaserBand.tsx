"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "./MotionKit";

const BASE_PRICE = 18990;
const SPRING = { type: "spring" as const, stiffness: 320, damping: 22 };

export default function DemoTeaserBand() {
  const [flashSale, setFlashSale] = useState(false);
  const activePrice = flashSale ? Math.round(BASE_PRICE * 0.85) : BASE_PRICE;

  return (
    <section className="bg-[#121211] py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-3xl bg-[#EAE4D7] px-6 py-10 md:py-14 sm:px-12 text-[#121211] flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8">
          {/* Left Copy */}
          <div className="max-w-xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#121211]/65">
              03 / ZERO-CODE CONTROL
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.02]">
              We build the engine.{" "}
              <span className="font-serif-accent italic font-normal text-[#E8451E]">
                You hold the keys.
              </span>
            </h2>
          </div>

          {/* Inline Live Dark/Warm-Bone Mini-Toggle + Magnetic Launch CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="flex items-center gap-3.5 rounded-full bg-[#121211] p-2 pr-5">
              <button
                type="button"
                onClick={() => setFlashSale((v) => !v)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.04em] transition-colors ${
                  flashSale
                    ? "bg-[#E8451E] text-[#F2EDE4]"
                    : "bg-[#1C1B19] text-[#F2EDE4] hover:bg-[#F2EDE4] hover:text-[#121211]"
                }`}
              >
                {flashSale ? "Flash Sale (-15%)" : "In Stock • Standard"}
              </button>

              <AnimatePresence mode="popLayout">
                <motion.span
                  key={activePrice}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={SPRING}
                  className="font-mono text-sm font-bold text-[#F2EDE4]"
                >
                  ₹{activePrice.toLocaleString("en-IN")}
                </motion.span>
              </AnimatePresence>
            </div>

            <Magnetic strength={0.28}>
              <Link
                href="/demo"
                className="group inline-flex items-center gap-2 rounded-full bg-[#121211] px-7 py-4 font-display text-sm font-bold text-[#F2EDE4] transition-colors hover:bg-[#E8451E]"
              >
                <span>Launch Full Zero-Code Demo</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
