"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Reusable cursor-tracking magnetic pull wrapper using GPU transforms only.
 */
export function Magnetic({
  children,
  strength = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-drawing horizontal 1px hairline divider (scaleX: 0 -> 1, origin-left).
 */
export function DrawHairline({
  className = "bg-[#F2EDE4]/12",
}: {
  className?: string;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, ease: EASE }}
      className={`h-px w-full origin-left ${className}`}
    />
  );
}

/**
 * Masked slide-up reveal wrapper for major editorial headings.
 */
export function MaskedReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      {immediate ? (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.6, delay, ease: EASE }}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.6, delay, ease: EASE }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
