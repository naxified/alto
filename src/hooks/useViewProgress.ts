"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Writes --vp (0 when an element's top meets the bottom of the screen, 1 when its bottom leaves the top)
 * on every [data-vp] element that is on screen, once per frame while the page scrolls.
 * CSS turns that one number into parallax, drift and scrubbed reveals.
 */
export function useViewProgress() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const live = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement))),
      {
        rootMargin: "120px 0px",
      },
    );
    let raf = 0;
    const paint = () => {
      raf = 0;
      const vh = innerHeight;
      live.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty("--vp", p.toFixed(4));
      });
    };
    const ask = () => (raf ||= requestAnimationFrame(paint));
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-vp]").forEach((el) => io.observe(el));
      ask();
    }, 60);
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
      io.disconnect();
    };
  }, [path]);
}
