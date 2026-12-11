"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { TechIcon } from "@/components/ui/TechIcon";

const RINGS = [
  { inset: "30%", duration: 26, reverse: false, items: site.orbit.slice(0, 4) },
  { inset: "16.5%", duration: 38, reverse: true, items: site.orbit.slice(4, 8) },
  { inset: "3%", duration: 54, reverse: false, items: site.orbit.slice(8, 12) },
];

export function OrbitRings() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(160,96,47,0.08),transparent_65%)]"
      />

      {RINGS.map((ring, ringIndex) => (
        <motion.div
          key={ring.inset}
          className="absolute"
          style={{ inset: ring.inset }}
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -40 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15 + ringIndex * 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="orbit-spin absolute inset-0 rounded-full border border-dashed border-zinc-300"
            style={{ "--dur": `${ring.duration}s`, animationDirection: ring.reverse ? "reverse" : "normal" } as React.CSSProperties}
          >
            {ring.items.map((item, i) => {
              const angle = (360 / ring.items.length) * i + ringIndex * 14;
              const rad = (angle * Math.PI) / 180;
              const left = (50 + 50 * Math.cos(rad)).toFixed(3);
              const top = (50 + 50 * Math.sin(rad)).toFixed(3);
              return (
                <div key={item.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
                  <div
                    className="orbit-counter"
                    style={{ "--dur": `${ring.duration}s`, animationDirection: ring.reverse ? "normal" : "reverse" } as React.CSSProperties}
                  >
                    <button
                      type="button"
                      aria-label={item.name}
                      className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-lg shadow-zinc-900/10 transition-[color,border-color,filter] duration-300 hover:border-primary/40 sm:h-14 sm:w-14"
                    >
                      <TechIcon icon={item.icon} size={22} />
                      <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        {item.name}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      ))}

      <motion.div
        className="absolute inset-[37%] flex flex-col items-center justify-center rounded-full text-center text-white shadow-[0_20px_60px_-10px_rgba(160,96,47,0.7)]"
        style={{ background: "radial-gradient(circle at 32% 28%, #fff4e6 0%, #d6a06a 22%, #a0602f 55%, #3b2414 100%)" }}
        initial={reduce ? false : { opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 120, damping: 14 }}
      >
        <span aria-hidden="true" className="absolute -inset-3 animate-ping rounded-full border border-primary/30 [animation-duration:3s]" />
        <span className="text-2xl font-bold leading-none sm:text-4xl">20+</span>
        <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/80 sm:text-[11px]">Tech</span>
      </motion.div>
    </div>
  );
}
