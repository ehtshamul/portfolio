"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, Crosshair, Sparkles, Target } from "lucide-react";
import { site } from "@/data/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { CutLine } from "@/components/ui/CutLine";
import { Reveal } from "@/components/ui/Reveal";
import { SectionDrift } from "@/components/ui/SectionDrift";

const ICONS = { current: Activity, focus: Crosshair, interests: Sparkles, goals: Target } as const;

export function Spotlight() {
  const reduce = useReducedMotion();

  return (
    <section
      id="spotlight"
      className="relative overflow-clip bg-[#060607] text-white"
      style={{
        marginTop: "calc(var(--cut) * -1)",
        paddingTop: "calc(var(--cut) + 3rem)",
        paddingBottom: "calc(var(--cut) + 4rem)",
        clipPath:
          "polygon(0% calc(var(--cut) * 0), 58% calc(var(--cut) * 1), 100% calc(var(--cut) * 0.15), 100% 100%, 0% 100%)",
      }}
    >
      <CutLine points="0,0 58,1 100,0.15" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-[10%] h-[55vw] max-h-[760px] w-[55vw] max-w-[760px] rounded-full bg-[radial-gradient(circle,rgba(227,32,79,0.22),transparent_65%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] bottom-[12%] h-[45vw] max-h-[620px] w-[45vw] max-w-[620px] rounded-full bg-[radial-gradient(circle,rgba(196,127,69,0.20),transparent_65%)]"
      />
      <SectionDrift>
        <div className="container-site">
        <div className="mb-12 max-w-2xl">
          <SectionTag index={site.spotlightHeading.index} label={site.spotlightHeading.label} dark />
          <MaskedHeading
            words={site.spotlightHeading.title}
            accentIndex={1}
            className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
          />
          <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">{site.spotlightHeading.description}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {site.spotlight.map((card, i) => {
            const Icon = ICONS[card.icon as keyof typeof ICONS] ?? Sparkles;
            return (
              <motion.article
                key={card.id}
                className="glass-card group relative overflow-hidden rounded-2xl p-5 transition-colors hover:border-white/25"
                initial={reduce ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(196,127,69,0.22),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#d6a06a] to-[#a30029] text-white shadow-lg shadow-black/30">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f0b98a]">{card.eyebrow}</h3>
                <ul className="mt-3 space-y-2">
                  {card.items.map((item) => (
                    <li key={item} className="flex gap-2 text-[13px] leading-snug text-zinc-300">
                      <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary-soft" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Beyond the shelf */}
        <Reveal className="mt-16">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-400">Beyond the shelf</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee-track flex w-max gap-2 group-hover:[animation-play-state:paused]" style={{ "--dur": "42s" } as React.CSSProperties}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-2 pr-2" aria-hidden={copy === 1}>
                  {site.interests.map((interest) => (
                    <span
                      key={`${copy}-${interest}`}
                      className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#d6a06a] to-[#e3204f]" />
                      {interest}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        </div>
      </SectionDrift>
    </section>
  );
}
