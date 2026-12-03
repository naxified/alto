"use client";

import { useEffect } from "react";

/**
 * Tilts any [data-tilt] card toward the mouse and moves a soft light (--lx, --ly) across it.
 * One listener for the whole page; does nothing on touch screens or with reduced motion.
 */
export function useTilt() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let card: HTMLElement | null = null;
    const reset = (el: HTMLElement) => {
      el.style.setProperty("--ta", "0deg");
      el.classList.remove("tilting");
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (card && card !== el) reset(card);
      card = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const len = Math.hypot(x, y) || 1;
      el.classList.add("tilting");
      el.style.setProperty("--ax", (-y / len).toFixed(3));
      el.style.setProperty("--ay", (x / len).toFixed(3));
      el.style.setProperty("--ta", `${(Math.min(0.5, len) * 14).toFixed(2)}deg`);
      el.style.setProperty("--lx", `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--ly", `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    const leave = () => card && reset(card);
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
}
