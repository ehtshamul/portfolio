"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, BadgeCheck, GraduationCap, Languages, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { CutLine } from "@/components/ui/CutLine";
import { Reveal } from "@/components/ui/Reveal";
import { SectionDrift } from "@/components/ui/SectionDrift";

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-clip bg-surface-light text-zinc-900"
      style={{
        marginTop: "calc(var(--cut) * -1)",
        paddingTop: "calc(var(--cut) + 3rem)",
        paddingBottom: "calc(var(--cut) + 4rem)",
        clipPath: "polygon(0% calc(var(--cut) * 0), 100% calc(var(--cut) * 1), 100% 100%, 0% 100%)",
      }}
    >
      <CutLine from={0} to={1} />
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* sticky summary column */}
          <div className="self-start lg:sticky lg:top-28">
            <SectionTag index={site.experienceHeading.index} label={site.experienceHeading.label} />
            <MaskedHeading
              words={site.experienceHeading.title}
              accentIndex={2}
              className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
            />
            <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-600 sm:text-lg">{site.experienceHeading.description}</p>

            <div className="mt-8">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                <Languages className="h-4 w-4 text-primary" /> Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {site.languages.map((lang) => (
                  <span key={lang} className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm font-medium text-zinc-700">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <Reveal delay={0.1} className="mt-8">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                <Award className="h-4 w-4 text-primary" /> Certifications & training
              </h3>
              <ul className="space-y-2">
                {site.certifications.map((cert) => (
                  <li key={cert.name} className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3">
                    <span className="flex items-start gap-2.5">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>
                        <span className="block text-sm font-medium text-zinc-800">{cert.name}</span>
                        <span className="block text-xs text-zinc-500">{cert.org}</span>
                      </span>
                    </span>
                    {"status" in cert && cert.status && (
                      <span className="shrink-0 rounded-full border border-amber-600/30 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                        {cert.status}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* internships + education */}
          <SectionDrift>
            <h3 className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              <span className="h-px w-8 bg-primary" /> Internships
            </h3>
            <div className="relative border-l border-zinc-200 pl-6 sm:pl-8">
              {site.internships.map((job, i) => (
                <motion.article
                  key={job.id}
                  className="relative mb-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_14px_30px_-24px_rgba(0,0,0,0.35)] sm:p-6"
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span aria-hidden="true" className="absolute -left-[calc(1.5rem+5px)] top-7 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-white sm:-left-[calc(2rem+5px)]" />
                  <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="rounded-full bg-zinc-900 px-3 py-1 font-mono text-[10.5px] text-white">{job.period}</span>
                    {job.note && (
                      <span className="rounded-full border border-amber-600/30 bg-amber-50 px-2.5 py-1 text-[10.5px] font-medium text-amber-800">
                        {job.note}
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-semibold tracking-tight text-zinc-900">{job.title}</h4>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-zinc-500">
                    <MapPin className="h-3.5 w-3.5" /> {job.organisation}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2 text-[13px] leading-relaxed text-zinc-600">
                        <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500">
              Internships listed separately from long-term professional experience. Dates shown as provided;
              FUSST dates are pending final confirmation.
            </p>

            <Reveal className="mt-12">
              <h3 className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                <GraduationCap className="h-4 w-4 text-primary" /> Education
              </h3>
              <div className="space-y-3">
                {site.education.map((edu) => (
                  <div key={edu.id} className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold tracking-tight text-zinc-900">{edu.title}</h4>
                      <span className="font-mono text-[11px] text-zinc-500">{edu.period}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-zinc-500">{edu.organisation}</p>
                    {edu.detail && <p className="mt-1 text-xs font-medium text-primary">{edu.detail}</p>}
                  </div>
                ))}
              </div>
            </Reveal>
          </SectionDrift>
        </div>
      </div>
    </section>
  );
}
