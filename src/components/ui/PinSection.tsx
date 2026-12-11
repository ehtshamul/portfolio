"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Pins a section for one viewport of scrolling while the next section slides
 * over it - the same layered reveal the reference uses between its final two
 * sections.
 *
 * Implementation notes (measured in Chrome):
 * - The sticky containing block needs an EXPLICIT height; padding-bottom does
 *   not give a sticky child any room.
 * - A negative margin on the containing block breaks sticky, so the "pull"
 *   that lets the next section overlap lives on an outer wrapper.
 * - `flow-root` contains the section's own negative seam margin.
 */
export function PinSection({
  children,
  pin = true,
  pull = false,
}: {
  children: ReactNode;
  pin?: boolean;
  pull?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<{ top: number; height: number | null }>({ top: 0, height: null });

  useLayoutEffect(() => {
    if (!pin) return;
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const h = el.offsetHeight;
      const vh = window.innerHeight;
      // The section's bottom meets the viewport bottom exactly when it pins.
      setState({ top: Math.min(0, vh - h), height: h + vh });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [pin]);

  const content = pin ? (
    <div ref={ref} style={{ position: "sticky", top: state.top, display: "flow-root" }}>
      {children}
    </div>
  ) : (
    children
  );

  return (
    <div style={{ marginTop: pull ? "calc(-100svh)" : undefined }}>
      <div style={{ height: pin && state.height ? state.height : undefined }}>{content}</div>
    </div>
  );
}
