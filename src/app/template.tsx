"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Crisp 0.4s Upward Curtain Wipe with Centered Inverted Studio Logo */}
      <motion.div
        aria-hidden="true"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-[#121211]"
      >
        <div className="absolute inset-x-0 top-0 h-[2px] bg-[#E8451E]" />
        <Image
          src="/turningpebble-logo.png"
          alt=""
          width={792}
          height={350}
          priority
          className="h-12 sm:h-16 w-auto brightness-0 invert opacity-95"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
