"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The hero section. Feeds the mouse position (--mx, --my, eased) and the scroll offset (--hy) to CSS,
 * which moves the contour lines, beans and bags at different depths.
 */
export function HeroFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      goal.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      goal.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      goal.x = 0;
      goal.y = 0;
    };
    const onScroll = () => el.style.setProperty("--hy", Math.min(1400, window.scrollY).toFixed(0));

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (still || window.scrollY > el.offsetHeight) return;
      now.x += (goal.x - now.x) * 0.06;
      now.y += (goal.y - now.y) * 0.06;
      el.style.setProperty("--mx", now.x.toFixed(4));
      el.style.setProperty("--my", now.y.toFixed(4));
    };

    onScroll();
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="yh" aria-label="Alto Coffee">
      {children}
    </section>
  );
}
