"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { site } from "@/data/site";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { CutLine } from "@/components/ui/CutLine";
import { Reveal } from "@/components/ui/Reveal";
import { SectionDrift } from "@/components/ui/SectionDrift";

export function Contact() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n- ${form.name}${form.email ? ` (${form.email})` : ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative z-10 overflow-clip bg-surface-dark text-white"
      style={{
        marginTop: "calc(-100svh - var(--cut))",
        paddingTop: "calc(var(--cut) + 3rem)",
        paddingBottom: "calc(var(--cut) + 1.5rem)",
        clipPath:
          "polygon(0% calc(var(--cut) * 1), 30% calc(var(--cut) * 1), 44% calc(var(--cut) * 0), 100% calc(var(--cut) * 0), 100% calc(100% - var(--cut) * 0.75), 0% calc(100% - var(--cut) * 0))",
        background: "linear-gradient(180deg, #141416 0%, #0b0b0d 55%, #070708 100%)",
      }}
    >
      <CutLine points="0,1 30,1 44,0 100,0" />
      <div className="container-site">
        <SectionDrift className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <SectionTag index={site.contact.index} label={site.contact.label} dark />
            <MaskedHeading
              words={site.contact.heading}
              accentIndex={3}
              className="mt-5 max-w-2xl text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
              stagger={0.06}
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">{site.contact.blurb}</p>

            <div className="mt-10 space-y-3">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-white/25"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#d6a06a] to-[#a30029] text-white">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-zinc-400">Email</span>
                  <span className="block break-all text-sm font-medium text-zinc-200 group-hover:text-white">{site.email}</span>
                </span>
              </a>
              {site.phone && (
                <a
                  href={`tel:${site.phone}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors hover:border-white/25"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#d6a06a] to-[#a30029] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-zinc-400">Phone</span>
                    <span className="block text-sm font-medium text-zinc-200 group-hover:text-white">{site.phone}</span>
                  </span>
                </a>
              )}
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#d6a06a] to-[#a30029] text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-zinc-400">Location</span>
                  <span className="block text-sm font-medium text-zinc-200">{site.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={site.contact.resume} download className="btn btn-outline-light">
                <Download className="h-4 w-4" />
                Download CV
              </a>
              {site.socials.length === 0 && <span className="text-xs text-zinc-400">GitHub &amp; LinkedIn links coming soon.</span>}
            </div>
          </Reveal>

          <motion.div
            className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-8"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-1 font-[family-name:var(--font-name)] text-2xl font-bold tracking-tight">Send a message</p>
            <p className="mb-6 text-sm text-zinc-400">Tell me about your project, role or idea.</p>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">Name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b0d]/60 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-primary-soft"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b0d]/60 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-primary-soft"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What would you like to build together?"
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0b0b0d]/60 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-primary-soft"
                />
              </label>
              <button type="submit" className="btn btn-primary w-full">
                <Send className="h-4 w-4" />
                Send message
              </button>
              <p className="text-center text-[11px] leading-relaxed text-zinc-400">
                {sent ? "Opening your email app - if nothing happens, write to " : site.contact.note}{" "}
                {sent && (
                  <a href={`mailto:${site.email}`} className="underline">
                    {site.email}
                  </a>
                )}
              </p>
            </form>
          </motion.div>
        </SectionDrift>

        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pb-6 pt-8 sm:flex-row sm:pr-2">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg font-[family-name:var(--font-name)] text-[11px] font-bold text-[#2b1a10]"
              style={{
                background: "linear-gradient(150deg, #f6e2c8 0%, #d6a06a 45%, #a0602f 100%)",
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -2px 4px rgba(60,30,10,0.35)",
              }}
            >
              {site.monogram}
            </span>
            <p className="text-xs text-zinc-400">
              © 2026 {site.name}. {site.footer.note}
            </p>
          </div>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-white"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-white/40">
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </footer>
      </div>
    </section>
  );
}
