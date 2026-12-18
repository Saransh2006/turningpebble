"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/studioData";
import { Magnetic, MaskedReveal } from "@/components/MotionKit";

const MAKING_OPTIONS = [
  {
    id: "Systems — Website & Admin Dashboard",
    title: "Systems — Website & Admin Dashboard",
    desc: "Fast storefront, business portal, and easy zero-code control from your phone.",
  },
  {
    id: "Identity — Brand & Packaging",
    title: "Identity — Brand & Packaging",
    desc: "Distinct brand identity, commercial packaging, and interactive Figma prototype.",
  },
  {
    id: "Full Transformation — Both",
    title: "Full Transformation — Both",
    desc: "Complete brand world engineered seamlessly into a live web flagship.",
  },
];

const START_OPTIONS = [
  {
    id: "Brand New Launch",
    title: "Brand New Launch",
    desc: "Launching a fresh venture or digital storefront from day one.",
  },
  {
    id: "Upgrading an Existing Site",
    title: "Upgrading an Existing Site",
    desc: "Replacing a slow or developer-locked site with a system you own.",
  },
  {
    id: "Low-Risk Phase 1 Pilot",
    title: "Low-Risk Phase 1 Pilot",
    desc: "Tightly scoped starter sprint (50% deposit) to validate speed & craft.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function StartProjectPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [direction, setDirection] = useState(1);

  const [making, setMaking] = useState(MAKING_OPTIONS[0].id);
  const [startingPoint, setStartingPoint] = useState(START_OPTIONS[2].id);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [contact, setContact] = useState("");
  const [emailNotice, setEmailNotice] = useState(false);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const goStep = (next: 1 | 2 | 3) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const briefBody = [
    "Hi TurningPebble! I'd like to start a project.",
    `• Service: ${making}`,
    `• Plan / Stage: ${startingPoint}`,
    `• Name: ${name.trim() || "Not provided"}`,
    `• Brand / Business: ${business.trim() || "Not provided"}`,
    `• Contact: ${contact.trim() || "Not provided"}`,
  ].join("\n");

  const whatsappHref = `https://wa.me/${STUDIO_CONTACT.whatsappRaw}?text=${encodeURIComponent(
    briefBody
  )}`;

  const emailSubject = business.trim()
    ? `Project Brief: ${making} — ${business.trim()}`
    : `Project Brief: ${making}`;
  const encodedSubject = encodeURIComponent(emailSubject);
  const encodedBody = encodeURIComponent(briefBody);
  const mailtoUrl = `mailto:${STUDIO_CONTACT.email}?subject=${encodedSubject}&body=${encodedBody}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_CONTACT.email
  )}&su=${encodedSubject}&body=${encodedBody}`;

  const handleSendEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(briefBody);
      }
    } catch {
      // Clipboard may be blocked in restricted contexts; continue opening email
    }

    setEmailNotice(true);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setEmailNotice(false);
    }, 8000);

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = mailtoUrl;
    } else {
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  };

  const progressPct = step === 1 ? "33.33%" : step === 2 ? "66.66%" : "100%";

  return (
    <main className="min-h-0 lg:min-h-[calc(100vh-72px)] bg-[#121211] pt-16 pb-12 md:pt-32 md:pb-28 text-[#F2EDE4]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Clean Step Progress Bar */}
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#1C1B19]">
          <motion.div
            className="h-full rounded-full bg-[#E8451E]"
            initial={false}
            animate={{ width: progressPct }}
            transition={{ duration: 0.45, ease: EASE }}
          />
        </div>

        <div className="mt-10 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#E8451E]">
            STEP 0{step} OF 03
          </span>
          <span className="font-mono text-xs text-[#8F8A82]">
            {step === 1
              ? "What are we making?"
              : step === 2
              ? "Where are we starting?"
              : "Let's connect"}
          </span>
        </div>

        <MaskedReveal immediate key={`heading-${step}`}>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold leading-[0.94] tracking-[-0.04em] text-[#F2EDE4]">
            {step === 1 && (
              <>
                What are we{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  making?
                </span>
              </>
            )}
            {step === 2 && (
              <>
                Where are we{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  starting?
                </span>
              </>
            )}
            {step === 3 && (
              <>
                Let&apos;s{" "}
                <span className="font-serif-accent italic font-normal text-[#E8451E]">
                  connect.
                </span>
              </>
            )}
          </h1>
        </MaskedReveal>

        {/* Step Slides */}
        <div className="mt-10 min-h-[320px]">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 1 && (
              <motion.div
                key="start-step-1"
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="divide-y divide-[#F2EDE4]/12 border-y border-[#F2EDE4]/12"
              >
                {MAKING_OPTIONS.map((item) => {
                  const selected = making === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMaking(item.id)}
                      className={`group flex w-full items-center justify-between gap-6 py-7 px-3 sm:px-5 text-left transition-colors ${
                        selected ? "bg-[#1C1B19]" : "hover:bg-[#1C1B19]/60"
                      }`}
                    >
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
                          {item.title}
                        </h2>
                        <p className="mt-1.5 text-sm sm:text-base text-[#8F8A82]">
                          {item.desc}
                        </p>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          selected
                            ? "border-[#F2EDE4] bg-[#F2EDE4] text-[#121211]"
                            : "border-[#F2EDE4]/20 text-transparent"
                        }`}
                      >
                        <Check className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="start-step-2"
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="divide-y divide-[#F2EDE4]/12 border-y border-[#F2EDE4]/12"
              >
                {START_OPTIONS.map((item) => {
                  const selected = startingPoint === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStartingPoint(item.id)}
                      className={`group flex w-full items-center justify-between gap-6 py-7 px-3 sm:px-5 text-left transition-colors ${
                        selected ? "bg-[#1C1B19]" : "hover:bg-[#1C1B19]/60"
                      }`}
                    >
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#F2EDE4]">
                          {item.title}
                        </h2>
                        <p className="mt-1.5 text-sm sm:text-base text-[#8F8A82]">
                          {item.desc}
                        </p>
                      </div>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          selected
                            ? "border-[#F2EDE4] bg-[#F2EDE4] text-[#121211]"
                            : "border-[#F2EDE4]/20 text-transparent"
                        }`}
                      >
                        <Check className="h-4 w-4" />
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="start-step-3"
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="space-y-8 pt-2"
              >
                {/* Clean Editorial Underline Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="group relative">
                    <label
                      htmlFor="start-name"
                      className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8A82] block mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="start-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="peer w-full border-b border-[#F2EDE4]/20 bg-transparent py-3 font-display text-xl font-bold text-[#F2EDE4] placeholder:text-[#8F8A82]/40 focus:outline-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#E8451E] transition-transform duration-300 peer-focus:scale-x-100" />
                  </div>

                  <div className="group relative">
                    <label
                      htmlFor="start-business"
                      className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8A82] block mb-2"
                    >
                      Business / Brand Name
                    </label>
                    <input
                      id="start-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Studio / Company Name"
                      className="peer w-full border-b border-[#F2EDE4]/20 bg-transparent py-3 font-display text-xl font-bold text-[#F2EDE4] placeholder:text-[#8F8A82]/40 focus:outline-none"
                    />
                    <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#E8451E] transition-transform duration-300 peer-focus:scale-x-100" />
                  </div>
                </div>

                <div className="group relative">
                  <label
                    htmlFor="start-contact"
                    className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8A82] block mb-2"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="start-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 / +977 or founder@company.com"
                    className="peer w-full border-b border-[#F2EDE4]/20 bg-transparent py-3 font-display text-xl font-bold text-[#F2EDE4] placeholder:text-[#8F8A82]/40 focus:outline-none"
                  />
                  <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#E8451E] transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                {/* Brief Summary Strip */}
                <div className="border-t border-[#F2EDE4]/12 pt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#8F8A82]">
                  <span className="font-bold text-[#E8451E]">SELECTED:</span>
                  <span className="text-[#F2EDE4]">{making}</span>
                  <span>•</span>
                  <span className="text-[#F2EDE4]">{startingPoint}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation & Final Actions */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => goStep((step - 1) as 1 | 2)}
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#8F8A82] hover:text-[#F2EDE4]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous Step</span>
            </button>
          ) : (
            <span className="font-mono text-xs text-[#8F8A82]">
              ZERO OBLIGATION • 24H RESPONSE
            </span>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => goStep((step + 1) as 2 | 3)}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F2EDE4] px-8 py-4 font-display text-sm font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <Magnetic strength={0.25}>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#F2EDE4] px-7 py-4 font-display text-sm font-bold text-[#121211] transition-colors hover:bg-[#E8451E] hover:text-[#F2EDE4]"
                >
                  <span>Send Brief on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={handleSendEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F2EDE4]/25 bg-[#1C1B19] px-7 py-4 font-display text-sm font-bold text-[#F2EDE4] transition-colors hover:border-[#F2EDE4]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Brief via Email</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <AnimatePresence>
          {emailNotice && step === 3 && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="mt-4 text-right font-mono text-xs text-[#8F8A82]"
            >
              Opening email — brief also copied to clipboard. Or email{" "}
              <a
                href={mailtoUrl}
                className="text-[#F2EDE4] underline decoration-[#F2EDE4]/30 underline-offset-4 hover:text-[#E8451E] hover:decoration-[#E8451E]"
              >
                {STUDIO_CONTACT.email}
              </a>{" "}
              directly.
            </motion.p>
          )}
        </AnimatePresence>

        {/* Direct Skip Strip */}
        <div className="mt-10 md:mt-16 border-t border-[#F2EDE4]/12 pt-6 md:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <span className="font-mono uppercase tracking-[0.08em] text-[#8F8A82]">
            PREFER SKIPPING THE FORM?
          </span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="font-mono text-xs text-[#F2EDE4] underline decoration-[#F2EDE4]/25 underline-offset-4 transition-colors hover:text-[#E8451E] hover:decoration-[#E8451E]"
            >
              {STUDIO_CONTACT.email}
            </a>
            <span className="text-[#8F8A82]" aria-hidden="true">
              •
            </span>
            <a
              href={`https://wa.me/${STUDIO_CONTACT.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[#F2EDE4] underline decoration-[#F2EDE4]/25 underline-offset-4 transition-colors hover:text-[#E8451E] hover:decoration-[#E8451E]"
            >
              {STUDIO_CONTACT.phoneDisplay} (WhatsApp / Call)
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
