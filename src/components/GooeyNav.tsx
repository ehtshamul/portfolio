"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, FolderOpen, Handshake, History, House, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = { id: string; label: string; icon: LucideIcon; cta?: boolean };

const ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: House },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "contact", label: "Hire me", icon: Handshake, cta: true },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "experience", label: "Experience", icon: History },
];

export function GooeyNav() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("home");
  const [drip, setDrip] = useState<{ id: string; key: number } | null>(null);

  useEffect(() => {
    if (!drip) return;
    const timer = window.setTimeout(() => setDrip(null), 950);
    return () => window.clearTimeout(timer);
  }, [drip]);

  useEffect(() => {
    const sections = ["home", "skills", "projects", "experience", "contact"];
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-3 z-50 px-4 sm:top-5 sm:px-6"
      initial={reduce ? false : { y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        aria-label="Main"
        className="relative mx-auto grid max-w-[680px] grid-cols-5 place-items-center rounded-[16px] px-2 py-2 sm:flex sm:w-max sm:items-center sm:gap-4 sm:rounded-[18px] sm:px-4"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <svg width="0" height="0" className="absolute">
            <defs>
              <filter id="nav-goo" filterUnits="objectBoundingBox" x="-0.02" y="-0.3" width="1.04" height="2.6">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b" />
                <feColorMatrix
                  in="b"
                  mode="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 20 -9"
                  result="goo"
                />
                <feMorphology in="goo" operator="erode" radius="1.2" result="inner" />
                <feComposite in="goo" in2="inner" operator="out" result="rimMask" />
                <feFlood floodColor="#ffffff" floodOpacity="0.38" />
                <feComposite in2="rimMask" operator="in" result="rim" />
                <feFlood floodColor="#0b0b0d" floodOpacity="0.38" />
                <feComposite in2="inner" operator="in" result="fill" />
                <feMerge>
                  <feMergeNode in="fill" />
                  <feMergeNode in="rim" />
                </feMerge>
              </filter>
            </defs>
          </svg>
          <div className="absolute inset-0 rounded-[18px] bg-[#0b0b0d]/60 shadow-[0_10px_18px_rgba(0,0,0,0.35)] backdrop-blur-md" />
          <div className="absolute inset-0" style={{ filter: "url(#nav-goo)" }}>
            <div className="absolute inset-0 rounded-[18px] bg-white" />
          </div>
          <div
            className="absolute inset-[1px] rounded-[17px]"
            style={{
              background:
                "radial-gradient(ellipse 30% 60% at 18% 10%, rgba(255,255,255,0.22), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 50%)",
              boxShadow: "inset 0 1px 1px rgba(255,255,255,0.3)",
            }}
          />
        </div>

        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id && !item.cta;
          if (item.cta) {
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={item.label}
                className="btn btn-primary group relative z-10 h-9 w-10 rounded-xl p-0 sm:h-11 sm:w-auto sm:px-6"
              >
                <Icon className="w-5 h-5 sm:hidden" aria-hidden="true" />
                <span className="hidden text-[12.5px] font-semibold uppercase tracking-[0.14em] sm:inline">
                  {item.label}
                </span>
              </a>
            );
          }
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setDrip({ id: item.id, key: Date.now() })}
              className="group relative z-10 flex h-9 w-11 items-center justify-center rounded-xl text-white sm:h-11 sm:w-14"
            >
              <span
                className={cn(
                  "absolute inset-0 rounded-xl bg-gradient-to-b from-white/[0.10] to-white/[0.03] ring-1 ring-inset ring-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_6px_16px_-8px_rgba(227,32,79,0.55)] transition-colors duration-300",
                  "group-hover:from-white/[0.14]",
                )}
              />
              {isActive && (
                <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#c47f45] via-[#e3204f] to-[#c47f45] shadow-[0_0_8px_rgba(227,32,79,0.8)]" />
              )}
              <Icon
                className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:-translate-y-px sm:h-[22px] sm:w-[22px]"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              {drip?.id === item.id && (
                <span
                  key={drip.key}
                  aria-hidden="true"
                  className="nav-drip pointer-events-none absolute left-1/2 top-[calc(100%+2px)] z-20 h-3 w-2 rounded-full"
                />
              )}
              <span className="pointer-events-none absolute left-1/2 top-full mt-2.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-white/10 bg-[#0b0b0d]/90 px-2 py-1 text-[11px] font-medium tracking-[0.03em] text-zinc-200 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </motion.header>
  );
}
