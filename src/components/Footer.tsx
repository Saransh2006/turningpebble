"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { STUDIO_CONTACT } from "@/data/studioData";

const STUDIO_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Crew", href: "/crew" },
  { label: "Pricing", href: "/pricing" },
  { label: "Live Demo", href: "/demo" },
  { label: "Start a Project", href: "/start" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#F2EDE4]/10 bg-[#0E0E0D] text-[#F2EDE4] pt-14 pb-10 md:pt-20 md:pb-14 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Oversized Interactive Headline Linking to /start */}
        <Link
          href="/start"
          className="group block pb-10 md:pb-14 transition-colors"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.94] tracking-[-0.04em] text-[#F2EDE4] transition-transform duration-300 ease-out group-hover:translate-x-2">
              Have an idea?{" "}
              <span className="font-serif-accent italic font-normal text-[#E8451E]">
                Let&apos;s make it loud.
              </span>
            </h2>
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F2EDE4]/20 font-display text-xl text-[#F2EDE4] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#E8451E] group-hover:bg-[#E8451E] group-hover:text-[#F2EDE4]">
              ↗
            </span>
          </div>
        </Link>

        {/* Crisp Studio Footprint */}
        <div className="border-t border-[#F2EDE4]/15 pt-10 pb-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6">
          {/* Left: Compact Mark & Positioning */}
          <div className="md:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <Link href="/" className="inline-block focus:outline-none">
                <Image
                  src="/turningpebble-logo.png"
                  alt="TurningPebble Studio"
                  width={792}
                  height={350}
                  className="h-7 sm:h-8 w-auto brightness-0 invert opacity-95"
                />
              </Link>
              <p className="mt-4 text-sm sm:text-base text-[#F2EDE4]/85">
                Web systems you own. Brands built to last.
              </p>
            </div>
            <p className="font-mono text-xs text-[#8F8A82]">
              Based in India · Working Worldwide
            </p>
          </div>

          {/* Middle: Studio Links */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F8A82]">
              STUDIO
            </p>
            <nav aria-label="Footer" className="mt-4 flex flex-col gap-2.5">
              {STUDIO_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="w-fit font-sans text-sm font-medium text-[#F2EDE4]/75 transition-colors hover:text-[#E8451E]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Direct Contact */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F8A82]">
              DIRECT CONTACT
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href="mailto:turningpebble@gmail.com"
                className="w-fit font-mono text-sm text-[#F2EDE4]/90 transition-colors hover:text-[#E8451E]"
              >
                turningpebble@gmail.com
              </a>
              <a
                href={`https://wa.me/${STUDIO_CONTACT.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit font-mono text-sm text-[#F2EDE4]/90 transition-colors hover:text-[#E8451E]"
              >
                WhatsApp: {STUDIO_CONTACT.phoneDisplay}
              </a>
              <p className="mt-1 text-xs text-[#8F8A82]">
                Typical reply: within a few hours
              </p>
            </div>
          </div>
        </div>

        {/* Thin Bottom Utility Bar */}
        <div className="border-t border-[#F2EDE4]/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#F2EDE4]/45">
          <p className="font-mono">© 2026 TurningPebble Studio</p>
          <div className="inline-flex items-center gap-2 font-mono">
            <span
              className="h-2 w-2 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
            <span>Accepting new projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
