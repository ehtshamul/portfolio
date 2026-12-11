"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; z: number; color: string };

/**
 * A slowly rotating particle globe drawn on a 2D canvas with perspective
 * projection - the "digital knowledge sphere" backdrop for the Together
 * section. No WebGL dependency.
 */
export function ParticleGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let time = 0;

    const COUNT = 850;
    const points: Point[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * golden;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        color: i % 19 === 0 ? "#e3204f" : i % 8 === 0 ? "#f6e2c8" : "#d6a06a",
      });
    }
    const arcs = Array.from({ length: 26 }, () => [Math.floor(Math.random() * COUNT), Math.floor(Math.random() * COUNT)] as const);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.36;
      const rot = time * 0.00016;
      const tilt = -0.3;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      // core glow behind the sphere
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
      glow.addColorStop(0, "rgba(214,160,106,0.18)");
      glow.addColorStop(0.55, "rgba(160,96,47,0.07)");
      glow.addColorStop(1, "rgba(160,96,47,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
      ctx.fill();

      const projected = points.map((p) => {
        const x = p.x * cosR - p.z * sinR;
        const zr = p.x * sinR + p.z * cosR;
        const y = p.y * cosT - zr * sinT;
        const z = p.y * sinT + zr * cosT;
        const persp = 1 / (1.9 - z * 0.55);
        return { sx: cx + x * R * persp * 1.15, sy: cy + y * R * persp * 1.15, z, color: p.color };
      });

      // constellation arcs
      for (const [i, j] of arcs) {
        const a = projected[i];
        const b = projected[j];
        if (!a || !b) continue;
        const mx = (a.sx + b.sx) / 2;
        const my = (a.sy + b.sy) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const len = Math.hypot(dx, dy) || 1;
        const ctrlX = mx + (dx / len) * Math.min(w, h) * 0.14;
        const ctrlY = my + (dy / len) * Math.min(w, h) * 0.14;
        const depth = Math.max(0, (a.z + b.z) / 2);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.quadraticCurveTo(ctrlX, ctrlY, b.sx, b.sy);
        ctx.strokeStyle = `rgba(214,160,106,${(0.04 + 0.16 * depth).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // dots, back to front
      projected.sort((a, b) => a.z - b.z);
      for (const p of projected) {
        const depth = (p.z + 1) / 2;
        ctx.globalAlpha = 0.1 + depth * 0.75;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 0.6 + depth * 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      time += 16;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
