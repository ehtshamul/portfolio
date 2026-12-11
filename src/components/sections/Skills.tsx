"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { CutLine } from "@/components/ui/CutLine";
import { TechIcon } from "@/components/ui/TechIcon";
import { OrbitRings } from "@/components/skills/OrbitRings";
import { ExpertiseAccordion } from "@/components/skills/ExpertiseAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionDrift } from "@/components/ui/SectionDrift";
import { cn } from "@/lib/utils";

export function Skills() {
  const [active, setActive] = useState("all");
  const groups = site.skills;
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const visible = active === "all" ? groups.flatMap((g) => g.items) : (groups.find((g) => g.id === active)?.items ?? []);

  return (
    <section
      id="skills"
      className="relative overflow-clip bg-surface-light text-zinc-900"
      style={{
        marginTop: "calc(var(--cut) * -1)",
        paddingTop: "calc(var(--cut) + 3rem)",
        paddingBottom: "calc(var(--cut) + 4rem)",
        clipPath: "polygon(0% calc(var(--cut) * 1), 100% calc(var(--cut) * 0), 100% 100%, 0% 100%)",
      }}
    >
      <CutLine from={1} to={0} />
      <SectionDrift>
        <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div>
            <SectionTag index={site.skillsHeading.index} label={site.skillsHeading.label} />
            <MaskedHeading
              words={site.skillsHeading.title}
              accentIndex={site.skillsHeading.title.length - 1}
              className="mb-5 mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
            />
            <p className="mb-8 max-w-md text-base leading-relaxed text-zinc-600 sm:text-lg">{site.skillsHeading.description}</p>

            <Reveal delay={0.05}>
              <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter technologies">
              <button
                role="tab"
                aria-selected={active === "all"}
                onClick={() => setActive("all")}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === "all" ? "text-white" : "bg-zinc-100 text-zinc-600 hover:text-zinc-900",
                )}
              >
                {active === "all" && <span className="absolute inset-0 rounded-full bg-zinc-900" />}
                <span className="relative">
                  All <span className={active === "all" ? "text-primary-soft" : "text-zinc-400"}>{total}</span>
                </span>
              </button>
              {groups.map((group) => (
                <button
                  key={group.id}
                  role="tab"
                  aria-selected={active === group.id}
                  onClick={() => setActive(group.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active === group.id ? "text-white" : "bg-zinc-100 text-zinc-600 hover:text-zinc-900",
                  )}
                >
                  {active === group.id && <span className="absolute inset-0 rounded-full bg-zinc-900" />}
                  <span className="relative">
                    {group.label}{" "}
                    <span className={active === group.id ? "text-primary-soft" : "text-zinc-400"}>{group.items.length}</span>
                  </span>
                </button>
              ))}
            </div>

            <motion.ul layout className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visible.map((item) => (
                  <motion.li
                    layout
                    key={`${active}-${item.name}`}
                    initial={{ opacity: 0, scale: 0.85, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="chip cursor-default"
                  >
                    <TechIcon icon={item.icon} size={20} />
                    <span className="truncate text-sm font-medium text-zinc-800">{item.name}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
            </Reveal>
          </div>

          <div>
            <OrbitRings />
          </div>
        </div>

        {/* core expertise */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              <span className="h-px w-8 bg-primary" />
              {site.expertiseHeading.label}
            </span>
            <MaskedHeading
              words={["What", "I", "bring", "to", "every", "project,", "end", "to", "end."]}
              className="mt-4 max-w-md text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl"
              stagger={0.05}
            />
          </div>
          <Reveal>
            <ExpertiseAccordion />
          </Reveal>
        </div>
        </div>
      </SectionDrift>
    </section>
  );
}
