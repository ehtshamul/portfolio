"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X, ZoomIn } from "lucide-react";
import { site } from "@/data/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { CutLine } from "@/components/ui/CutLine";
import { SectionDrift } from "@/components/ui/SectionDrift";

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const projects = site.projects;
  const total = projects.length;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  useMotionValueEvent(smooth, "change", (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActive(i);
  });

  const goto = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const pinned = el.offsetHeight - window.innerHeight;
    const y = el.offsetTop + pinned * ((index + 0.5) / total);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % total));
      if (event.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + total) % total));
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [lightbox, total]);

  const project = projects[active];
  const lightboxProject = lightbox === null ? null : projects[lightbox];

  return (
    <section
      id="projects"
      className="relative overflow-clip bg-surface-dark text-white"
      style={{
        marginTop: "calc(var(--cut) * -1)",
        paddingTop: "calc(var(--cut) + 3rem)",
        paddingBottom: "calc(var(--cut) + 2rem)",
        clipPath:
          "polygon(0% calc(var(--cut) * 0), 58% calc(var(--cut) * 1), 100% calc(var(--cut) * 0.15), 100% 100%, 0% 100%)",
        background: "linear-gradient(180deg, #4a2914 0%, #3a200f 40%, #24140a 100%)",
      }}
    >
      <CutLine points="0,0 58,1 100,0.15" />

      <SectionDrift>
        <div className="container-site">
          <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <SectionTag index={site.projectsHeading.index} label={site.projectsHeading.label} dark />
              <MaskedHeading
                words={site.projectsHeading.title}
                accentIndex={1}
                className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-300 sm:text-base">{site.projectsHeading.description}</p>
          </div>
        </div>
      </SectionDrift>

      {/* pinned stage track */}
      <div ref={trackRef} className="relative" style={{ height: `${total * 65 + 100}svh` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
          {/* ambient background */}
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_20%,rgba(196,127,69,0.20),transparent_55%)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(227,32,79,0.14),transparent_55%)]" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#24140a] to-transparent" />

          {/* giant outlined marquee */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[3%] select-none overflow-hidden">
            <div className="marquee-track flex w-max" style={{ "--dur": "46s" } as React.CSSProperties}>
              {[0, 1].map((copy) => (
                <span key={copy} className="text-outline whitespace-nowrap pr-16 text-[18vw] font-bold leading-none tracking-tighter">
                  {project.shortTitle} · {project.shortTitle} ·
                </span>
              ))}
            </div>
          </div>

          {/* stage content */}
          <div className="container-site relative z-10 flex h-full items-center pb-16 pt-16 sm:pt-20 lg:pt-6">
            <div className="grid w-full items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
              {/* text */}
              <div className="order-2 lg:order-1">
                <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-zinc-400">
                  <span className="font-mono text-primary-soft">
                    {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                  <span className="h-px w-8 bg-white/25" />
                  <span className="truncate">{project.category}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.id}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -18 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="max-w-xl text-2xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">{project.title}</h3>
                    <p className="mt-3 max-w-md text-[13px] leading-relaxed text-zinc-300 sm:mt-4 sm:text-[15px]">{project.description}</p>
                    <ul className="mt-4 hidden space-y-1.5 sm:block">
                      {project.points.map((point) => (
                        <li key={point} className="flex gap-2 text-[12.5px] leading-snug text-zinc-400">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-soft" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 hidden flex-wrap gap-1.5 md:flex">
                      {project.stack.map((tech) => (
                        <span key={tech} className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[10.5px] text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setLightbox(active)} className="btn btn-primary group !py-2.5 text-[13px]">
                    View images
                    <ZoomIn className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  </button>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#f0b98a]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f0b98a]" />
                    {project.status}
                  </span>
                </div>
              </div>

              {/* gallery */}
              <div className="order-1 lg:order-2">
                <div className="group relative w-full cursor-zoom-in overflow-hidden rounded-[1.3rem] border border-white/15 bg-black/40 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
                  <button
                    type="button"
                    onClick={() => setLightbox(active)}
                    aria-label={`Open ${project.title} images`}
                    className="block w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-soft"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-[16/11]">
                      <AnimatePresence mode="sync">
                        <motion.img
                          key={project.id}
                          src={project.image}
                          alt={`${project.title} cover artwork`}
                          initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduce ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </AnimatePresence>
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                    </div>
                  </button>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm"
                  >
                    {project.tags[0]}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-black"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-4 font-[family-name:var(--font-name)] text-3xl font-bold text-white/80"
                  >
                    {project.index}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* progress rail */}
          <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goto(i)}
                aria-label={`Go to ${p.shortTitle}`}
                aria-current={i === active}
                className="group flex items-center justify-center p-1"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    i === active ? "h-6 w-1.5 bg-primary-soft" : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/60"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="absolute bottom-5 left-5 z-20 hidden items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-zinc-500 sm:flex sm:left-8 lg:left-14">
            Scroll to explore
            <span className="relative h-px w-10 overflow-hidden bg-white/20">
              <span className="absolute inset-y-0 left-0 w-4 animate-[rail_2s_ease-in-out_infinite] bg-primary-soft" />
            </span>
          </div>
        </div>
      </div>

      <style>{`@keyframes rail { 0% { transform: translateX(-100%);} 60%,100% { transform: translateX(320%);} }`}</style>

      {/* lightbox */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxProject.title} images`}
            className="fixed inset-0 z-[90] flex flex-col bg-[#0b0b0d]/97 backdrop-blur-md"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
              <div className="flex min-w-0 items-center gap-3 text-sm">
                <span className="font-mono text-primary-soft">
                  {String((lightbox ?? 0) + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-zinc-200">{lightboxProject.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightbox((i) => (i === null ? i : (i - 1 + total) % total))}
                  aria-label="Previous project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox((i) => (i === null ? i : (i + 1) % total))}
                  aria-label="Next project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close image viewer"
                  className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
              <motion.figure
                key={lightboxProject.id}
                className="w-full max-w-4xl"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightboxProject.image}
                  alt={`${lightboxProject.title} cover artwork`}
                  className="max-h-[70svh] w-full rounded-xl border border-white/10 object-contain"
                />
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span>{lightboxProject.category}</span>
                  <span className="uppercase tracking-[0.15em] text-[#f0b98a]">{lightboxProject.status}</span>
                </figcaption>
              </motion.figure>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
