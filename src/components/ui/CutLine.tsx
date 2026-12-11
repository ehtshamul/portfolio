"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

type CutLineProps = {
  /** Polyline points in the 0-100 x / 0-1 y space, matching the section clip-path. */
  points?: string;
  from?: number;
  to?: number;
};

/**
 * The glowing copper hairline that sits on the diagonal seam between sections.
 * It draws itself in when the seam enters the viewport.
 * The parent section must be relatively positioned.
 */
export function CutLine({ points, from = 0, to = 1 }: CutLineProps) {
  const id = useId();
  const gradientId = `cut-line-gradient-${id.replace(/[:]/g, "")}`;
  const reduce = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 1"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "100%",
        height: "var(--cut)",
        overflow: "visible",
        pointerEvents: "none",
        zIndex: 1,
        filter: "drop-shadow(0 0 6px rgba(160,96,47,0.9))",
      }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c47f45" />
          <stop offset="0.5" stopColor="#e3204f" />
          <stop offset="1" stopColor="#c47f45" />
        </linearGradient>
      </defs>
      <motion.polyline
        points={points ?? `0,${from} 100,${to}`}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-5%" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </svg>
  );
}
