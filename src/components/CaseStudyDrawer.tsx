"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { CaseStudyItem } from "@/data/studioData";
import ProjectBrowserPreview from "./ProjectBrowserPreview";

interface CaseStudyDrawerProps {
  study: CaseStudyItem | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({
  study,
  onClose,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E0E0D]/75 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={study.title}
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-[#F2EDE4]/12 bg-[#121211] p-6 sm:p-10 text-[#F2EDE4] shadow-2xl"
          >
            <div>
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#F2EDE4]/12 pb-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#E8451E]">
                    {study.index}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#8F8A82]">
                    {study.domain}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EDE4]/15 text-[#F2EDE4] transition-colors hover:bg-[#F2EDE4] hover:text-[#121211]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Color Banner */}
              <div
                style={{
                  backgroundColor: study.bgHex,
                  color: study.textHex,
                }}
                className="mt-7 rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: study.chipBg,
                        color: study.chipText,
                      }}
                      className="rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.0]">
                  {study.title}
                </h2>
              </div>

              {/* Live Client Browser Screenshot */}
              <div className="mt-6">
                <ProjectBrowserPreview
                  study={study}
                  sizes="(max-width: 768px) 92vw, 600px"
                />
              </div>

              {/* Problem -> Architecture -> Outcome Breakdown */}
              <div className="mt-8 space-y-6">
                <div className="border-b border-[#F2EDE4]/12 pb-5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#8F8A82] block mb-2">
                    01 / THE PROBLEM
                  </span>
                  <p className="text-base leading-relaxed text-[#F2EDE4]">
                    {study.problem}
                  </p>
                </div>

                <div className="border-b border-[#F2EDE4]/12 pb-5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E8451E] block mb-2">
                    02 / ARCHITECTURE
                  </span>
                  <p className="text-base leading-relaxed text-[#8F8A82]">
                    {study.architecture}
                  </p>
                </div>

                <div className="border-b border-[#F2EDE4]/12 pb-5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#10B981] block mb-2">
                    03 / OUTCOME
                  </span>
                  <p className="text-base font-semibold leading-relaxed text-[#F2EDE4]">
                    {study.outcome}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#8F8A82] block mb-3">
                    DELIVERABLES SHIPPED
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {study.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#F2EDE4]/12 bg-[#1C1B19] px-3.5 py-1.5 font-mono text-[11px] text-[#F2EDE4]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-10 border-t border-[#F2EDE4]/12 pt-6 flex items-center justify-between gap-4">
              <a
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] px-7 py-3.5 font-display text-sm font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs uppercase tracking-[0.06em] text-[#8F8A82] hover:text-[#F2EDE4]"
              >
                Close [ESC]
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
