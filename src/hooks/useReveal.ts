"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds "in" to every .rv or [data-in] element the first time it scrolls into view, which plays its animation.
 * A clipped element (.mx-unveil starts fully clipped) has no visible area, so the browser never reports it
 * on screen; for those we watch the parent instead.
 */
export function useReveal() {
  const path = usePathname();
  useEffect(() => {
    const waiting = new Map<Element, Element[]>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (waiting.get(e.target) ?? [e.target]).forEach((el) => el.classList.add("in"));
          waiting.delete(e.target);
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    const t = window.setTimeout(
      () =>
        document.querySelectorAll(".rv:not(.in), [data-in]:not(.in)").forEach((el) => {
          const watch = el.classList.contains("mx-unveil") && el.parentElement ? el.parentElement : el;
          waiting.set(watch, [...(waiting.get(watch) ?? []), el]);
          io.observe(watch);
        }),
      60,
    );
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [path]);
}
