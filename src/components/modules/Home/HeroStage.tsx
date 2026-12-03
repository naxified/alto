"use client";

import { useEffect, useRef, useState } from "react";
import { COFFEE_BY_ID } from "@/data/coffees";
import { HERO_DURATION, HERO_ORDER } from "@/data/home";
import { vars } from "@/lib/cssVars";

/**
 * Two bags on a coloured haze: the current coffee in front leaning left, the next one behind leaning right.
 * Every 6.5 seconds the next coffee steps forward. Hovering the bags holds the current one.
 */
export function HeroStage() {
  const [hi, setHi] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    let elapsed = 0;
    let last = 0;
    let raf = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      // Nothing to animate once the hero has scrolled away.
      if (window.scrollY > window.innerHeight * 1.2 || paused.current) return;
      elapsed += dt;
      if (elapsed >= HERO_DURATION) {
        elapsed = 0;
        setHi((i) => (i + 1) % HERO_ORDER.length);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="yh-stage rise" style={vars({ "--d": ".35s" })}>
      {HERO_ORDER.map((h, i) => (
        <span key={h.id} className={`yh-haze ${i === hi ? "on" : ""}`} style={vars({ "--g": h.glow })} aria-hidden="true" />
      ))}
      <div className="yh-bags" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
        <div className="yh-bags-in">
          {HERO_ORDER.map((h, i) => {
            const c = COFFEE_BY_ID[h.id];
            const role = i === hi ? "on" : i === (hi + 1) % HERO_ORDER.length ? "nx" : "";
            return <img key={h.id} className={`yh-bag ${role}`} src={c.img.cut} alt={i === hi ? `Alto ${c.name} coffee bag` : ""} />;
          })}
        </div>
      </div>
    </div>
  );
}
