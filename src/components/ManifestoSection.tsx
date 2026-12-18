"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface WordSpec {
  text: string;
  highlight: boolean;
}

const STATEMENT =
  "Most agencies hand you a pretty website and lock you out of the controls. We build fast systems you hold the keys to—paired with creative energy that makes people stop scrolling.";

const ACCENT_WORDS = new Set(["fast", "systems", "keys", "creative", "energy"]);

const WORDS: WordSpec[] = STATEMENT.split(" ").map((word) => {
  const clean = word.replace(/[^a-zA-Z]/g, "").toLowerCase();
  return {
    text: word,
    highlight: ACCENT_WORDS.has(clean),
  };
});

function ScrubWord({
  word,
  index,
  total,
  progress,
}: {
  word: WordSpec;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${
        word.highlight ? "text-[#E8451E]" : "text-[#F2EDE4]"
      }`}
    >
      {word.text}
    </motion.span>
  );
}

export default function ManifestoSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section
      ref={containerRef}
      className="border-t border-[#F2EDE4]/10 bg-[#121211] py-14 md:py-28 lg:py-36 text-[#F2EDE4]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-[-0.03em]">
          {WORDS.map((word, idx) => (
            <ScrubWord
              key={`${idx}-${word.text}`}
              word={word}
              index={idx}
              total={WORDS.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
