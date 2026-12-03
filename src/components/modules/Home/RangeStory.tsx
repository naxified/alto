"use client";

import { useEffect, useRef } from "react";
import { CoffeeCard } from "@/components/shared/CoffeeCard";
import { COFFEE_BY_ID } from "@/data/coffees";
import { RANGE } from "@/data/home";
import { bean } from "@/data/media";
import { CHAPTERS, ease, keyframes, seg, STORY_BEANS } from "./storyMotion";
import { Split } from "@/components/shared/Split";

const STEPS = [
  {
    n: "01",
    title: "Ripened at",
    em: "2,300 m",
    text: "Hambela is the highest coffee we roast. Freezing Ethiopian nights hold the cherry back for weeks, and the cup pays it back in blueberry and jasmine.",
    chips: ["Blueberry", "Jasmine", "Bergamot"],
  },
  {
    n: "02",
    title: "Never Older",
    em: "Than a Week",
    text: "Small light-roast batches in Denver, shipped within 48 hours. Fresh is not a promise here. It is printed on the front of every bag.",
    chips: ["Light roast", "12 oz", "Whole bean or ground"],
  },
];

const PROGRESS = ["Grown high", "Roasted fresh", "Meet the range", "Pick yours"];

interface Measure {
  W: number;
  H: number;
  m: boolean;
  slots: { x: number; y: number; w: number; h: number }[];
  bags: HTMLElement[];
  beans: HTMLElement[];
  steps: HTMLElement[];
  cards: HTMLElement | null;
  bar: HTMLElement | null;
  labs: HTMLElement[];
}

/**
 * A pinned scroll story. One bag rises, tilts, then four bags fan out and drop into their cards,
 * while two short chapters fade in and out and roasted beans drift past.
 */
export function RangeStory() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = ref.current;
    if (!sec) return;
    const stage = sec.firstElementChild as HTMLElement;
    let raf = 0;
    let p: number | null = null;
    let cache: Measure | null = null;
    let isStatic: boolean | null = null;

    const measure = (W: number, H: number): Measure => {
      const rel = (el: HTMLElement) => {
        let x = 0;
        let y = 0;
        let n: HTMLElement | null = el;
        while (n && n !== stage) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent as HTMLElement | null;
        }
        return { x, y, w: el.offsetWidth, h: el.offsetHeight };
      };
      const q = (s: string) => Array.from(stage.querySelectorAll<HTMLElement>(s));
      return {
        W,
        H,
        m: W < 700,
        slots: q(".ys-slot").map(rel),
        bags: q(".ys-bag"),
        beans: q(".ys-bean"),
        steps: q(".ys-t"),
        cards: stage.querySelector(".ys-cards"),
        bar: stage.querySelector(".ys-bar i"),
        labs: q(".ys-prog li"),
      };
    };

    const paint = (p: number, c: Measure) => {
      const { W, H, m } = c;
      let j = 0;
      while (j < CHAPTERS.length - 2 && p > CHAPTERS[j + 1]) j++;
      const t = ease(seg(p, CHAPTERS[j], CHAPTERS[j + 1]));

      c.bags.forEach((el, i) => {
        const s = c.slots[i];
        if (!s) return;
        const K = [...keyframes(i, W, H, m), { x: s.x + s.w / 2, y: s.y + s.h * 0.54, h: s.h * 0.82, r: 0, o: 1 }];
        const a = K[j];
        const b = K[j + 1];
        const v = (k: keyof typeof a) => a[k] + (b[k] - a[k]) * t;
        el.style.transform = `translate3d(${(v("x") - 119).toFixed(1)}px,${(v("y") - 200).toFixed(1)}px,0) rotate(${v("r").toFixed(2)}deg) scale(${(v("h") / 400).toFixed(4)})`;
        el.style.opacity = v("o").toFixed(3);
      });

      const win = (a: number, b: number) => Math.min(a <= 0 ? 1 : seg(p, a - 0.05, a), 1 - seg(p, b, b + 0.05));
      [
        [0, 0.17],
        [0.25, 0.4],
      ].forEach(([a, b], i) => {
        const el = c.steps[i];
        if (!el) return;
        const o = ease(win(a, b));
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0,${((1 - o) * 26).toFixed(1)}px,0)`;
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
      });

      const co = ease(seg(p, 0.76, 0.88));
      if (c.cards) {
        c.cards.style.opacity = co.toFixed(3);
        c.cards.style.transform = `translate3d(0,${((1 - co) * 48).toFixed(1)}px,0)`;
        c.cards.style.pointerEvents = co > 0.5 ? "auto" : "none";
      }

      const bo = 1 - seg(p, 0.4, 0.58);
      c.beans.forEach((el, i) => {
        const B = STORY_BEANS[i];
        const x = (m ? B[0] * 0.9 + 0.05 : B[0]) * W + p * B[2] * W;
        const y = B[1] * H + p * B[3] * H;
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(B[4] + p * B[5]).toFixed(1)}deg)`;
        el.style.opacity = bo.toFixed(3);
      });

      if (c.bar) c.bar.style.transform = `scaleX(${p.toFixed(4)})`;
      const k = p < 0.2 ? 0 : p < 0.44 ? 1 : p < 0.8 ? 2 : 3;
      c.labs.forEach((el, i) => (el.className = i === k ? "on" : i < k ? "done" : ""));
    };

    const frame = () => {
      raf = 0;
      // Very tall screens see the whole story at once, so it sits still in its final state.
      const st = window.innerHeight > 1400;
      if (st !== isStatic) {
        isStatic = st;
        sec.classList.toggle("static", st);
        cache = null;
      }
      const W = stage.offsetWidth;
      const H = stage.offsetHeight;
      let target = 1;
      if (!st) {
        const r = sec.getBoundingClientRect();
        target = Math.min(1, Math.max(0, -r.top / Math.max(1, sec.offsetHeight - H)));
      }
      p = p == null || st ? target : p + (target - p) * 0.13;
      if (Math.abs(target - p) < 0.0004) p = target;
      if (!cache || cache.W !== W || cache.H !== H) cache = measure(W, H);
      paint(p, cache);
      if (p !== target) kick();
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onResize = () => {
      cache = null;
      kick();
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    const t = window.setTimeout(onResize, 80);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const range = RANGE.map((id) => COFFEE_BY_ID[id]);

  return (
    <section ref={ref} className="ys" id="range" aria-labelledby="ys-h">
      <div className="ys-stage">
        <div className="ys-head yw">
          <p className="ykick">The Range</p>
          <h2 id="ys-h" className="yd ys-h" data-in>
            <Split text="Four Mountains." />{" "}
            <em>
              <Split text="One Obsession." from={2} />
            </em>
          </h2>
        </div>
        <ol className="ys-steps">
          {STEPS.map((s) => (
            <li key={s.n} className="ys-t">
              <span className="ys-n">{s.n}</span>
              <h3 className="yd">
                {s.title} <em>{s.em}</em>
              </h3>
              <p>{s.text}</p>
              <div className="ys-chips">
                {s.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <div className="ys-cards">
          {range.map((c) => (
            <CoffeeCard key={c.id} coffee={c} className="ys-card">
              <div className="ys-slot">
                <span className="ys-alt">Grown at {c.alt.toLocaleString("en-US")} m</span>
              </div>
            </CoffeeCard>
          ))}
        </div>
        {range.map((c) => (
          <img key={c.id} className="ys-bag" src={c.img.cut} alt="" />
        ))}
        {STORY_BEANS.map((b, i) => (
          <span key={i} className="ys-bean">
            <img src={bean(i + 3)} alt="" style={{ width: b[6] }} />
          </span>
        ))}
        <div className="ys-prog yw" aria-hidden="true">
          <ol>
            {PROGRESS.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
          <span className="ys-bar">
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}
