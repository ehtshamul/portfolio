"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function ExpertiseAccordion() {
  const [open, setOpen] = useState<string | null>(site.expertise[0].index);
  const reduce = useReducedMotion();

  return (
    <div className="divide-y divide-zinc-200 border-y border-zinc-200">
      {site.expertise.map((item) => {
        const isOpen = open === item.index;
        return (
          <div key={item.index}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.index)}
              aria-expanded={isOpen}
              className="group flex w-full items-center gap-4 py-5 text-left"
            >
              <span className="font-mono text-xs text-primary">{item.index}</span>
              <span className="flex-1 text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-primary sm:text-xl">
                {item.title}
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-zinc-500 transition-all duration-300",
                  isOpen && "rotate-45 border-primary bg-primary text-white",
                )}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pl-8 pr-10">
                    <p className="max-w-xl text-sm leading-relaxed text-zinc-600">{item.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {item.tools.map((tool) => (
                        <span key={tool} className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-600">
                          {tool}
                        </span>
                      ))}
                      <a
                        href="#contact"
                        className="ml-auto text-xs font-semibold uppercase tracking-[0.15em] text-primary underline-offset-4 hover:underline"
                      >
                        Let&apos;s talk
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
