"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts the number inside a label (like "1,800 m+" or "48 h") up from zero the first time it is seen.
 * Prints the final label on the server and for anyone who prefers less motion.
 */
export function CountUp({ value, ms = 1600 }: { value: string; ms?: number }) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/[\d,.]+/);
    if (!el || !m || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(m[0].replace(/,/g, ""));
    let raf = 0;
    const print = (n: number) => value.replace(m[0], Math.round(n).toLocaleString("en-US"));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / ms);
          setShown(print(target * (1 - Math.pow(1 - k, 4))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        setShown(print(0));
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, ms]);

  return (
    <span ref={ref} className="mx-count" aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
