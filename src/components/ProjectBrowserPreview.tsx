"use client";

import React from "react";
import Image from "next/image";
import type { CaseStudyItem } from "@/data/studioData";

interface ProjectBrowserPreviewProps {
  study: CaseStudyItem;
  sizes?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  className?: string;
}

/**
 * Sleek macOS-style browser frame rendering a real client screenshot.
 */
export default function ProjectBrowserPreview({
  study,
  sizes = "(max-width: 1024px) 92vw, 48vw",
  priority = false,
  hoverZoom = false,
  className = "",
}: ProjectBrowserPreviewProps) {
  return (
    <div
      className={`w-full rounded-2xl border border-[#F2EDE4]/15 bg-[#121211]/95 p-3 sm:p-4 text-[#F2EDE4] backdrop-blur-md ${className}`}
    >
      {/* Sleek macOS Browser Top Bar */}
      <div className="flex items-center justify-between border-b border-[#F2EDE4]/12 pb-2.5 sm:pb-3 px-1">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/85" />
        </div>
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.06em] text-[#8F8A82]">
          https://{study.domain}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
      </div>

      {/* Real Client Screenshot Viewport */}
      <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1C1B19]">
        <Image
          src={study.image}
          alt={`${study.title} live website preview`}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover object-top ${
            hoverZoom
              ? "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              : ""
          }`}
        />
      </div>
    </div>
  );
}
