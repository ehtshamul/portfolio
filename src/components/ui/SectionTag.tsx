"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionTagProps = {
  index: string;
  label: string;
  dark?: boolean;
  className?: string;
};

export function SectionTag({ index, label, dark = false, className }: SectionTagProps) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("inline-flex items-center gap-3 text-xs sm:text-sm font-medium tracking-[0.25em] uppercase", className)}>
      <span className={cn("font-mono", dark ? "text-primary-soft" : "text-primary")}>{index}</span>
      <motion.span
        className="h-px w-10 origin-left bg-primary"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <span className={dark ? "text-zinc-400" : "text-zinc-500"}>{label}</span>
    </div>
  );
}
