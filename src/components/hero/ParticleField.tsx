"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; r: number; vx: number; vy: number; a: number; color: string };
type Swirl = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  curl: number;
  r0: number;
  r1: number;
  color: string;
  alpha: number;
  t: number;
};

const COLORS = ["#d6a06a", "#e3204f", "#c47f45", "#f6e2c8"];
const LIFE = 3.2;

const rgba = (hex: string, alpha: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let dots: Dot[] = [];
    let swirls: Swirl[] = [];
    let w = 0;
    let h = 0;
    let last = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((w * h) / 22000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.08 - Math.random() * 0.22,
        a: 0.12 + Math.random() * 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const spawnBurst = () => {
      if (reduce) return;
      const scale = Math.min(1.6, Math.max(0.6, Math.min(w, h) / 1000));
      const originX = w >= 1024 ? w * 0.74 : w / 2;
      const originY = w >= 1024 ? h * 0.52 : h * 0.3;
      for (let i = 0; i < 46; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (2 + Math.random() * 4) * scale;
        swirls.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.6 + 1.2,
          curl: (Math.random() * 2.4 - 1.2) * scale,
          r0: (1 + Math.random() * 2) * scale,
          r1: (6 + Math.random() * 11) * scale,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 0.14 + Math.random() * 0.12,
          t: -0.05 * i,
        });
      }
    };

    const draw = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0.016;
      last = now;
      ctx.clearRect(0, 0, w, h);

      // ambient dust
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -4) {
          d.y = h + 4;
          d.x = Math.random() * w;
        }
        if (d.x < -4) d.x = w + 4;
        if (d.x > w + 4) d.x = -4;
        ctx.globalAlpha = d.a;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // swirl burst
      ctx.globalCompositeOperation = "lighter";
      for (const s of swirls) {
        s.t += dt;
        if (s.t < 0) continue;
        const progress = s.t / LIFE;
        const cos = Math.cos(s.curl * dt);
        const sin = Math.sin(s.curl * dt);
        const vx = s.vx * cos - s.vy * sin;
        const vy = s.vx * sin + s.vy * cos;
        s.vx = vx;
        s.vy = vy;
        s.x += s.vx * dt * (1 - 0.6 * progress);
        s.y += s.vy * dt * (1 - 0.6 * progress);
        const r = s.r0 + (s.r1 - s.r0) * Math.sqrt(progress);
        const alpha = s.alpha * Math.sin(Math.min(progress, 1) * Math.PI);
        if (r <= 0 || alpha <= 0) continue;
        const gradient = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
        gradient.addColorStop(0, rgba(s.color, alpha));
        gradient.addColorStop(1, rgba(s.color, 0));
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      swirls = swirls.filter((s) => s.t < LIFE);

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("hero:drop", spawnBurst);
    if (reduce) {
      // static frame
      ctx.clearRect(0, 0, w, h);
    } else {
      raf = requestAnimationFrame(draw);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("hero:drop", spawnBurst);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
