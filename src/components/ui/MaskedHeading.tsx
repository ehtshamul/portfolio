"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type MaskedHeadingProps = {
  words: readonly string[];
  className?: string;
  accentIndex?: number;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  stagger?: number;
  rotate?: number;
};

export function MaskedHeading({
  words,
  className,
  accentIndex,
  as = "h2",
  delay = 0,
  stagger = 0.08,
  rotate = 4,
}: MaskedHeadingProps) {
  const reduce = useReducedMotion();
  const Tag = as;
  const Component = motion[Tag];

  return (
    <Tag className={className}>
      <span className="sr-only">{words.join(" ")}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.22em] last:mr-0">
            <Component
              className={cn("inline-block", accentIndex === i && "text-primary")}
              initial={reduce ? false : { y: "115%", rotate: rotate }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.75, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </Component>
          </span>
        ))}
      </span>
    </Tag>
  );
}
