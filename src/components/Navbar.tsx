"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Magnetic } from "./MotionKit";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Crew", href: "/crew" },
  { label: "Pricing", href: "/pricing" },
  { label: "Live Demo", href: "/demo" },
];

function RollLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex h-5 items-center overflow-hidden font-sans text-sm font-semibold tracking-[-0.01em] ${
        active ? "text-[#E8451E]" : "text-[#F2EDE4]"
      }`}
    >
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full block text-[#E8451E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {label}
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY >= 120);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showLogo = pathname !== "/" || pastHero;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#F2EDE4]/10 bg-[#121211]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        {/* Left: Real Studio Typographic Logo (hidden on / while in Hero above fold) */}
        <motion.div
          initial={false}
          animate={
            showLogo
              ? { opacity: 1, x: 0 }
              : { opacity: 0, x: -12 }
          }
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={showLogo ? "pointer-events-auto" : "pointer-events-none"}
        >
          <Link href="/" className="inline-flex items-center focus:outline-none">
            <motion.div
              whileHover={{ scale: 1.04, rotate: -1.5 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="origin-left will-change-transform"
            >
              <Image
                src="/turningpebble-logo.png"
                alt="TurningPebble Studio"
                width={792}
                height={350}
                priority
                className="h-[34px] sm:h-[38px] w-auto brightness-0 invert opacity-95"
              />
            </motion.div>
          </Link>
        </motion.div>

        {/* Center: Clean Links with Bottom-Up Hover Text-Roll */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <RollLink
              key={item.href}
              href={item.href}
              label={item.label}
              active={pathname === item.href}
            />
          ))}
        </nav>

        {/* Right: Magnetic Warm Bone Pill CTA warming to Vermilion */}
        <div className="hidden md:block">
          <Magnetic strength={0.28}>
            <Link
              href="/start"
              className="group relative inline-flex items-center overflow-hidden rounded-full bg-[#F2EDE4] px-5 py-2.5 font-sans text-xs font-bold tracking-[0.01em] text-[#121211] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full rounded-full bg-[#E8451E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#F2EDE4]">
                Start a Project ↗
              </span>
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#F2EDE4]/15 text-[#F2EDE4]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#F2EDE4]/10 bg-[#121211] md:hidden"
          >
            <div className="flex flex-col gap-3 px-5 py-5">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F2EDE4] hover:text-[#E8451E]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/start"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#F2EDE4] px-5 py-3 text-sm font-bold text-[#121211]"
              >
                Start a Project ↗
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2px Spring-Smoothed Warm Vermilion Scroll Progress Thread */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full origin-left bg-[#E8451E]"
      />
    </header>
  );
}
