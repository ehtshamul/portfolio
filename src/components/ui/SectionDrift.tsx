"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Scroll-linked section transition, matching the pinned Together -> Contact
 * reveal: the content rises into place as the section enters, holds, then
 * slides further up as the next section is dragged into view.
 *
 * Only wrap content that does not contain `position: fixed` or `sticky`
 * elements (a transform creates a containing block for them).
 */
export function SectionDrift({
  children,
  className,
  strength = 1,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [64 * strength, 0, 0, -88 * strength]);
  const scale = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0.985, 1, 1, 0.985]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y, scale }}>
      {children}
    </motion.div>
  );
}
