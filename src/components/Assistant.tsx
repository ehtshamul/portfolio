"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, Check, Copy, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { site } from "@/data/site";

type Message = { from: "bot" | "user"; text: string };

const SUGGESTIONS = ["Skills?", "Education?", "Experience?", "Contact?"];
const GREETING: Message = { from: "bot", text: "Hi! Ask me about Ehtsham's skills, education, experience, projects or contact details." };

const KB: { keys: string[]; answer: () => string }[] = [
  {
    keys: ["hello", "hi", "hey", "salam"],
    answer: () => "Hello! Ask me about Ehtsham's skills, education, experience, projects or contact details.",
  },
  {
    keys: ["who", "about", "yourself", "name", "summary", "bio"],
    answer: () =>
      "Ehtsham Ul Haq - Librarian specialising in library systems & automation, based in Rawalpindi. He holds a BS in Information Management from the University of the Punjab.",
  },
  {
    keys: ["skill", "tool", "tech", "stack", "software", "know"],
    answer: () =>
      "Core areas: Koha LMS, DSpace, MARC21/DDC cataloguing, Calibre-Web and MERN web development. The Skills section lists everything.",
  },
  {
    keys: ["education", "study", "studying", "degree", "university", "college", "school"],
    answer: () => "BS Information Management, University of the Punjab (2022-2026). Also F.A. IT (2021) and Matric Science (2019).",
  },
  {
    keys: ["experience", "intern", "internship", "work", "job", "employed"],
    answer: () => "Internships at UET Lahore (Jan-Apr 2026) and FUSST Islamabad (Aug 2026 - present).",
  },
  {
    keys: ["project", "portfolio", "built", "building", "koha", "dspace", "calibre", "press"],
    answer: () => "Four featured projects: Koha LMS, DSpace Repository, Press Club Website and Digital Library work - see the Projects section.",
  },
  {
    keys: ["certif", "training", "course", "google"],
    answer: () => "Koha and OPAC training, Google Project Management, IBM JavaScript, and Google IT Support (in progress).",
  },
  {
    keys: ["language", "speak", "english", "urdu", "punjabi"],
    answer: () => `Languages: ${site.languages.join(", ")}.`,
  },
  {
    keys: ["contact", "email", "hire", "reach", "connect", "phone", "mail"],
    answer: () => `Email: ${site.email} · ${site.location}. Open to full-time roles, internships and collaborations.`,
  },
  {
    keys: ["location", "where", "city", "based", "live", "address"],
    answer: () => "Ehtsham is based in Rawalpindi, Pakistan. Only the city is shared publicly.",
  },
  {
    keys: ["resume", "cv", "download"],
    answer: () => "You can download the CV from the Contact section.",
  },
  {
    keys: ["interest", "hobby", "focus", "goal"],
    answer: () => "Library automation, digital libraries, institutional repositories, AI and research retrieval.",
  },
  {
    keys: ["available", "open", "opportunit", "freelance", "collab"],
    answer: () => "Yes - open to full-time opportunities, internships and collaborations in library systems, automation and digitisation.",
  },
];

function answerFor(question: string): string {
  const q = question.toLowerCase();
  let best: { score: number; answer: () => string } | null = null;
  for (const entry of KB) {
    const score = entry.keys.filter((k) => q.includes(k)).length;
    if (score > 0 && (!best || score > best.score)) best = { score, answer: entry.answer };
  }
  if (best) return best.answer();
  return "I only know this portfolio - try skills, education, experience, projects or contact.";
}

export function Assistant() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const replyTimer = useRef<number | null>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => window.clearTimeout(replyTimer.current ?? undefined), []);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;
    setMessages((m) => [...m, { from: "user", text: q }]);
    setInput("");
    setCopied(false);
    setTyping(true);
    window.clearTimeout(replyTimer.current ?? undefined);
    replyTimer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: answerFor(q) }]);
      setTyping(false);
    }, 520 + Math.random() * 320);
  };

  const clear = () => {
    window.clearTimeout(replyTimer.current ?? undefined);
    setTyping(false);
    setCopied(false);
    setMessages([GREETING]);
  };

  const copyLast = async () => {
    const last = [...messages].reverse().find((m) => m.from === "bot");
    if (!last) return;
    try {
      await navigator.clipboard.writeText(last.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Shelf assistant"
            className="fixed bottom-24 right-4 z-[80] flex h-[min(560px,78svh)] w-[min(440px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#141416]/97 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:right-6"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f6e2c8] via-[#d6a06a] to-[#a0602f] text-[#2b1a10] shadow-md">
                <BookOpen className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Shelf Assistant</p>
                <p className="truncate text-[10.5px] text-zinc-400">Local demo · answers from this portfolio</p>
              </div>
              <button
                type="button"
                onClick={copyLast}
                aria-label={copied ? "Answer copied" : "Copy last answer"}
                className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={clear}
                aria-label="Clear conversation"
                className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg, i) => (
                <div key={i} className={msg.from === "user" ? "flex justify-end" : "flex justify-start"}>
                  <p
                    className={
                      msg.from === "user"
                        ? "max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br from-[#c47f45] to-[#8a4a20] px-3.5 py-2 text-[12.5px] leading-relaxed text-white"
                        : "max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-3.5 py-2 text-[12.5px] leading-relaxed text-zinc-200"
                    }
                  >
                    {msg.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <span className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary-soft"
                        style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.9s" }}
                      />
                    ))}
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 px-3 pb-3 pt-2.5">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] text-zinc-300 transition-colors hover:border-primary-soft/50 hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <form
                className="flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(input);
                }}
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, studies, contact…"
                  aria-label="Ask the shelf assistant"
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[12.5px] text-white placeholder-zinc-500 outline-none transition-colors focus:border-primary-soft"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#d6a06a] to-[#a30029] text-white transition-transform hover:scale-105"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="fixed bottom-4 right-4 z-[70] sm:bottom-6 sm:right-6"
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.2, type: "spring", stiffness: 140, damping: 14 }}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Ask the shelf assistant"
          aria-expanded={open}
          className="group relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#141416]/90 text-white shadow-[0_10px_18px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-soft"
        >
          <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,127,69,0.35),transparent_65%)]" />
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f6e2c8] via-[#d6a06a] to-[#a0602f] text-[#2b1a10] shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]">
            {open ? <X className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
          </span>
          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e3204f] opacity-60 [animation-duration:2.5s]" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#141416] bg-[#e3204f]" />
          </span>
        </button>
      </motion.div>
    </>
  );
}
