"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { setSmoothScroll } from "@/lib/smoothScroll";

/**
 * Eases the page's wheel and trackpad scrolling with Lenis. It moves the real window scroll,
 * so scroll events, sticky sections and useViewProgress keep working as before.
 * Touch scrolling stays native, and nothing changes for people who ask for reduced motion.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    setSmoothScroll(lenis);
    return () => {
      setSmoothScroll(null);
      lenis.destroy();
    };
  }, []);
}

