"use client";

import { useEffect, useState } from "react";
import { Database, Globe, LibraryBig, Tags } from "lucide-react";
import { site } from "@/data/site";

const ICONS = {
  library: LibraryBig,
  repository: Database,
  web: Globe,
  catalogue: Tags,
} as const;

export function BuildCluster() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = site.buildCards.length;

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % total), 3200);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const slot = (i: number) => {
    const diff = (i - active + total) % total;
    if (diff === 0) return { x: "0%", scale: 1, z: 4, opacity: 1 };
    if (diff === 1) return { x: "84%", scale: 0.88, z: 3, opacity: 1 };
    if (diff === total - 1) return { x: "-84%", scale: 0.88, z: 3, opacity: 1 };
    return { x: "0%", scale: 0.8, z: 1, opacity: 0 };
  };

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mb-5 h-[72px] w-[72px] lg:mx-0 lg:mb-7 lg:h-[118px] lg:w-[118px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {site.buildCards.map((card, i) => {
        const s = slot(i);
        const Icon = ICONS[card.icon as keyof typeof ICONS] ?? LibraryBig;
        return (
          <div
            key={card.title}
            aria-hidden="true"
            className="absolute inset-0 transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
            style={{ zIndex: s.z, opacity: s.opacity, transform: `translateX(${s.x}) scale(${s.scale})` }}
          >
            <span className="relative flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-lg border border-white/15 bg-[linear-gradient(160deg,rgba(40,30,24,0.92),rgba(16,14,13,0.9))] p-1.5 text-center shadow-[0_16px_30px_-16px_rgba(0,0,0,0.9)] lg:gap-1.5 lg:p-3">
              <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,127,69,0.28),transparent_60%)]" />
              <Icon className="h-5 w-5 shrink-0 text-[#f2be8c] lg:h-7 lg:w-7" strokeWidth={1.6} aria-hidden="true" />
              <span className="w-full leading-tight" style={{ textShadow: "0 1px 2px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,0.8)" }}>
                <span className="block w-full truncate px-0.5 text-[9px] font-semibold text-[#f2be8c] lg:text-[12.5px]">{card.title}</span>
                <span className="mt-0.5 hidden w-full truncate text-[9.5px] leading-snug text-zinc-300 lg:block">{card.sub}</span>
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
