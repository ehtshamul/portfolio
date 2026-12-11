"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const SESSION_KEY = "ehtsham-portfolio:loaded";

export function Preloader() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "visible" | "lifting" | "done">("idle");

  useEffect(() => {
    const already = typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1";
    if (already || reduce) {
      setPhase("done");
      document.documentElement.classList.remove("overflow-hidden");
      return;
    }
    document.documentElement.classList.add("overflow-hidden");
    setPhase("visible");
    const lift = window.setTimeout(() => setPhase("lifting"), 1500);
    const finish = window.setTimeout(() => {
      setPhase("done");
      sessionStorage.setItem(SESSION_KEY, "1");
      document.documentElement.classList.remove("overflow-hidden");
    }, 2400);
    return () => {
      window.clearTimeout(lift);
      window.clearTimeout(finish);
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [reduce]);

  if (phase === "done" || phase === "idle") return null;

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_40%,#2a2a2e_0%,#1c1c1f_60%,#141416_100%)]"
      animate={phase === "lifting" ? { y: "-101%", borderBottomLeftRadius: "50%", borderBottomRightRadius: "50%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id="loader-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
          <filter id="loader-gummy" x="-20%" y="-20%" width="140%" height="140%">
            <feMorphology in="SourceGraphic" operator="dilate" radius="1.5" result="fat" />
            <feGaussianBlur in="fat" stdDeviation="1.6" result="soft" />
            <feComponentTransfer in="soft" result="shape">
              <feFuncA type="table" tableValues="0 0 1 1" />
            </feComponentTransfer>
            <feGaussianBlur in="shape" stdDeviation="3.5" result="height" />
            <feSpecularLighting in="height" surfaceScale="5" specularConstant="1.1" specularExponent="22" lightingColor="#ffffff" result="spec">
              <fePointLight x="-120" y="-180" z="220" />
            </feSpecularLighting>
            <feComposite in="spec" in2="shape" operator="in" result="shine" />
            <feOffset in="height" dx="-3" dy="-4" result="off" />
            <feComposite in="shape" in2="off" operator="out" result="rim" />
            <feFlood floodColor="#000" floodOpacity="0.28" />
            <feComposite in2="rim" operator="in" result="shade" />
            <feMerge>
              <feMergeNode in="shape" />
              <feMergeNode in="shade" />
              <feMergeNode in="shine" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
        <div aria-hidden="true" className="absolute -inset-20" style={{ filter: "url(#loader-goo)" }}>
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 rounded-full bg-[#4fd1e8]"
              style={{ width: 46, height: 46, marginLeft: -23, marginTop: -23 }}
              animate={{
                x: [-60, 56, -48, 66][i],
                y: [-36, -46, 52, 40][i],
                scale: [0.6, 1, 0.5, 0.9],
                opacity: [0.35, 0.8, 0.3, 0.6],
              }}
              transition={{ duration: 5 + i, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            />
          ))}
        </div>
        <motion.div
          className="relative flex h-24 w-24 items-center justify-center rounded-3xl"
          style={{
            background: "linear-gradient(150deg, #f6e2c8 0%, #d6a06a 45%, #a0602f 100%)",
            filter: "url(#loader-gummy) drop-shadow(0 14px 14px rgba(90,55,30,0.28))",
            boxShadow: "inset 0 2px 2px rgba(255,255,255,0.7), inset 0 -8px 14px rgba(60,30,10,0.35)",
          }}
          initial={{ scale: 0, rotate: -18 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
        >
          <span className="font-[family-name:var(--font-name)] text-3xl font-bold tracking-tight text-[#2b1a10]">EH</span>
        </motion.div>
        <span aria-hidden="true" className="absolute -bottom-7 left-1/2 h-3 w-24 -translate-x-1/2 rounded-[50%] bg-black/50 blur-md" />
      </div>
      <span className="sr-only">Loading portfolio</span>
    </motion.div>
  );
}
