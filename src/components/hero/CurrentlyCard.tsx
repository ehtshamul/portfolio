"use client";

import { ArrowDown, BookMarked } from "lucide-react";
import { site } from "@/data/site";

export function CurrentlyCard() {
  return (
    <figure className="group relative w-full cursor-pointer rounded-2xl border border-white/15 bg-black/60 py-4 pl-16 pr-5 text-left shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)] backdrop-blur-[3px] transition-colors hover:border-white/30">
      <span aria-hidden="true" className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-rose shadow-lg shadow-black/30">
        <BookMarked className="h-5 w-5 text-white" strokeWidth={1.8} />
      </span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f0b98a]">{site.currently.eyebrow}</p>
        <p className="mt-1 text-[13px] leading-snug text-white sm:text-sm">{site.currently.title}</p>
        <p className="mt-1.5 text-xs leading-snug text-zinc-300">{site.currently.note}</p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#f0b98a] transition-colors hover:text-white"
        >
          See the work
          <ArrowDown className="h-[13px] w-[13px] transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {site.currently.status}
        </span>
      </div>
    </figure>
  );
}
