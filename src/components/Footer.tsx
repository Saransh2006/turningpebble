"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { STUDIO_CONTACT } from "@/data/studioData";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Crew", href: "/crew" },
  { label: "Live Demo", href: "/demo" },
  { label: "Start a Project", href: "/start" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#F2EDE4]/10 bg-[#0E0E0D] text-[#F2EDE4] pt-14 pb-10 md:pt-20 md:pb-12 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Oversized Interactive Headline Linking to /start */}
        <Link
          href="/start"
          className="group block border-b border-[#F2EDE4]/12 pb-10 md:pb-14 transition-colors"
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

        {/* Oversized Inverted Signature Stacked Logo Lockup */}
        <div className="border-b border-[#F2EDE4]/12 py-8 md:py-16">
          <Image
            src="/turningpebble-logo.png"
            alt="TurningPebble Studio"
            width={792}
            height={350}
            className="w-full max-w-4xl h-auto brightness-0 invert opacity-95 select-none"
          />
        </div>

        {/* Minimal Bottom Bar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="font-mono text-xs text-[#F2EDE4]/85 transition-colors hover:text-[#E8451E]"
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
              className="font-mono text-xs text-[#F2EDE4]/85 transition-colors hover:text-[#E8451E]"
            >
              {STUDIO_CONTACT.phoneDisplay}
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-xs font-semibold text-[#8F8A82] transition-colors hover:text-[#F2EDE4]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="font-mono text-[11px] text-[#8F8A82]">
            © 2026 TurningPebble Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
