"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { CutLine } from "@/components/ui/CutLine";
import { ParticleGlobe } from "./ParticleGlobe";
import { Magnetic } from "@/components/ui/Magnetic";

export function Together() {
  const reduce = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ["start end", "end start"] });
  const globeScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.92, 1.06, 0.94]);
  const globeY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const headingY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <div
      ref={wrapperRef}
      style={{ marginTop: "calc(var(--cut) * -1)", height: "calc(245svh + var(--cut))" }}
      className="relative"
    >
      <section
        id="together"
        className="relative flex items-center overflow-clip bg-surface-dark text-white"
        style={{
          position: "sticky",
          top: "calc(var(--cut) * -1)",
          height: "calc(100svh + var(--cut))",
          paddingTop: "calc(var(--cut) + 2rem)",
          paddingBottom: "calc(var(--cut) + 2rem)",
          clipPath: "polygon(0% calc(var(--cut) * 1), 100% calc(var(--cut) * 0), 100% 100%, 0% 100%)",
          background: "linear-gradient(180deg, #1c1c1f 0%, #111114 55%, #0b0b0d 100%)",
        }}
      >
        <CutLine from={1} to={0} />

        {/* particle globe simulation */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={reduce ? undefined : { scale: globeScale, y: globeY }}
        >
          <ParticleGlobe className="h-full w-full" />
        </motion.div>

        {/* readability overlays */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,20,0.92)_0%,rgba(17,17,20,0.72)_38%,rgba(17,17,20,0.08)_75%),linear-gradient(0deg,rgba(11,11,13,0.55)_0%,transparent_30%)]"
        />

        {/* drifting code backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-[38%] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_40%,black_80%,transparent)] lg:block"
          style={{ filter: "opacity(0.2)" }}
        >
          <div className="code-drift" style={{ "--dur": "38s" } as React.CSSProperties}>
            {[0, 1].map((copy) => (
              <div key={copy} className="p-6">
                {site.codeRows[1].map((block) => (
                  <div key={`${copy}-${block.file}`} className="mb-5 rounded-lg border border-white/10 bg-white/[0.03] p-3">
                    <p className="mb-2 font-mono text-[10px] text-[#d6a06a]">{block.file}</p>
                    <pre className="font-mono text-[10px] leading-[1.7] text-zinc-400">
                      {block.lines.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                    </pre>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <motion.div className="container-site relative z-10" style={reduce ? undefined : { y: headingY }}>
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.3em] text-[#f0b98a]">04.5 · Together</p>
          <h2 className="max-w-4xl text-[clamp(2.4rem,7vw,6rem)] font-bold leading-[1.02] tracking-tight">
            <span className="sr-only">{site.together.heading.join(" ")}</span>
            <span aria-hidden="true">
              {site.together.heading.map((word, i) => (
                <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] align-bottom last:mr-0">
                  <motion.span
                    className={`inline-block ${i >= site.together.heading.length - 1 ? "text-gradient-brand" : ""}`}
                    initial={reduce ? false : { y: "110%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h2>
          <motion.p
            className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {site.together.sub}
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Magnetic>
              <a href="#contact" className="btn btn-outline-light group mt-8">
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* giant outline marquee */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[2%] select-none overflow-hidden">
          <div className="marquee-track flex w-max" style={{ "--dur": "54s" } as React.CSSProperties}>
            {[0, 1].map((copy) => (
              <span key={copy} className="text-outline whitespace-nowrap pr-16 text-[18vw] font-bold leading-none tracking-tighter">
                Libraries · Metadata · Code ·
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
