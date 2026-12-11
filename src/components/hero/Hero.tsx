"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { ParticleField } from "./ParticleField";
import { RotatingWord } from "./RotatingWord";
import { StatCounter } from "./StatCounter";
import { BuildCluster } from "./BuildCluster";
import { CurrentlyCard } from "./CurrentlyCard";
import { Magnetic } from "@/components/ui/Magnetic";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const burstFired = useRef(false);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.55 && !burstFired.current) {
      burstFired.current = true;
      window.dispatchEvent(new Event("hero:drop"));
    }
    if (v < 0.2) burstFired.current = false;
  });

  return (
    <section
      ref={heroRef}
      id="home"
      className="noise relative z-0 flex min-h-[100svh] flex-col justify-center overflow-clip bg-[#060607] px-5 pb-[calc(var(--cut)+4rem)] pt-24 text-white sm:px-8 lg:min-h-[calc(100svh+var(--cut))] lg:px-14 lg:pb-[calc(var(--cut)+6.5rem)] lg:pt-28"
    >
      <ParticleField className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* portrait / photo */}
      <motion.div
        className="relative z-[5] mx-auto mt-4 w-[66%] max-w-[300px] sm:w-[50%] sm:max-w-[340px] lg:absolute lg:bottom-0 lg:right-[4%] lg:mx-0 lg:mt-0 lg:w-[34%] lg:max-w-[470px] xl:right-[7%] xl:w-[32%] xl:max-w-[480px]"
        style={reduce ? undefined : { y: portraitY }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.35, ease }}
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[55%] aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,127,69,0.26),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[55%] aspect-square w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#d6a06a]/25 spin-slow"
        />

        <div className="relative mx-auto w-[86%] max-w-[290px] lg:w-full lg:max-w-none">
          <div
            className="relative overflow-hidden rounded-[1.7rem] p-[1.5px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]"
            style={{ background: "linear-gradient(160deg, rgba(246,226,200,0.75), rgba(160,96,47,0.35) 35%, rgba(227,32,79,0.4) 70%, rgba(214,160,106,0.6))" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem] bg-[#14100c]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photo.webp"
                alt="Portrait of Ehtsham Ul Haq"
                width={900}
                height={900}
                draggable={false}
                className="absolute inset-0 h-full w-full select-none object-cover"
                style={{ objectPosition: "50% 22%" }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(246,226,200,0.16),transparent_55%)]" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#060607]/85 via-[#060607]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-zinc-300">Rawalpindi · PK</span>
                <span aria-hidden="true" className="flex items-center gap-1 text-[9px] uppercase tracking-[0.18em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open
                </span>
              </div>
            </div>
          </div>

          {/* floating ornaments - kept clear of the face */}
          <div className="float-y absolute -left-5 top-[58%] hidden items-center gap-2 rounded-full border border-white/12 bg-[#0b0b0d]/80 px-3 py-1.5 text-[10px] font-medium text-zinc-200 shadow-lg backdrop-blur-md sm:flex">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#d6a06a] to-[#a0602f] text-[9px] font-bold text-white">K</span>
            Koha LMS
          </div>
          <div className="float-y absolute -right-4 top-[74%] hidden items-center gap-2 rounded-full border border-white/12 bg-[#0b0b0d]/80 px-3 py-1.5 text-[10px] font-medium text-zinc-200 shadow-lg backdrop-blur-md sm:flex" style={{ animationDelay: "-2s" }}>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#d6a06a] to-[#a30029] text-[9px] font-bold text-white">D</span>
            DSpace
          </div>
        </div>
      </motion.div>

      <motion.div className="relative z-10 mx-auto w-full max-w-[1600px]" style={reduce ? undefined : { y: textY }}>
        <div className="mx-auto max-w-[560px] text-center lg:mx-0 lg:text-left">
          <h1
            aria-label="Ehtsham Ul Haq"
            className="mb-5 text-[3.4rem] leading-[0.92] tracking-tight sm:text-8xl lg:text-[8rem] xl:text-[9.6rem]"
            style={{ fontFamily: "var(--font-name)" }}
          >
            <span className="block overflow-y-clip overflow-x-visible pb-[0.08em]">
              <motion.span
                className="text-gradient-brand name-shine inline-block font-bold"
                style={{ letterSpacing: "-0.02em" }}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.15, ease }}
              >
                Ehtsham
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mb-4 flex flex-wrap items-baseline justify-center gap-x-2 text-base text-zinc-100 sm:text-xl lg:justify-start"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease }}
          >
            <span className="hidden h-px w-10 self-center bg-zinc-500 sm:inline-block" aria-hidden="true" />
            {site.hero.rolePrefix}{" "}
            <RotatingWord words={site.hero.rotating} className="inline-block whitespace-nowrap font-semibold text-primary-soft" />
          </motion.p>

          <motion.p
            className="mx-auto mb-8 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base lg:mx-0"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
          >
            {site.hero.intro}
          </motion.p>

          <motion.div
            className="mb-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease }}
          >
            <Magnetic>
              <a href="#projects" className="btn btn-primary group">
                {site.hero.primaryCta}
                <ArrowUpRight className="h-[17px] w-[17px] transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="px-2 py-3 text-sm font-semibold text-zinc-200 underline decoration-zinc-500 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white"
            >
              {site.hero.secondaryCta}
            </a>
          </motion.div>

          <motion.div
            className="flex items-stretch justify-center divide-x divide-white/10 lg:justify-start"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease }}
          >
            {site.stats.map((stat, i) => (
              <div key={stat.label} className={i === 0 ? "pr-5 sm:pr-8" : "px-5 sm:px-8"}>
                <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* build cards + currently card */}
      <motion.div
        className="relative z-20 mt-12 w-full lg:absolute lg:bottom-[calc(var(--cut)+1.5rem)] lg:right-[7%] lg:mt-0 lg:flex lg:w-[380px] lg:flex-col lg:items-end xl:right-[calc(7%_+_min(32%,480px)_+_1.5rem)] xl:w-[400px]"
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.75, ease }}
      >
        <BuildCluster />
        <CurrentlyCard />
      </motion.div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-[calc(var(--cut)+1.25rem)] right-5 z-30 hidden items-center gap-3 text-xs uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-white sm:flex sm:right-8 lg:right-14"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        Scroll
        <span className="relative h-8 w-px overflow-hidden bg-white/25">
          <span className="absolute left-0 top-0 h-3 w-px animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-white" />
        </span>
      </motion.div>
      <style>{`@keyframes scroll-cue { 0% { transform: translateY(-100%);} 60%,100% { transform: translateY(320%);} }`}</style>
    </section>
  );
}
