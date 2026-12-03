import { bean } from "@/data/media";
import { vars } from "@/lib/cssVars";

/** left %, top %, scroll speed, spin per scroll, float delay, width, rotation, bean photo */
type B = [number, number, number, number, string, number, string, number];

const HERO: B[] = [
  [3, 12, 0.32, 0.05, "-0s", 74, "-20deg", 1],
  [9, 64, 0.55, -0.08, "-1.2s", 46, "40deg", 2],
  [44, 9, 0.2, 0.1, "-0.6s", 34, "10deg", 3],
  [58, 78, 0.42, 0.06, "-2s", 58, "-50deg", 4],
  [93, 16, 0.5, -0.05, "-0.9s", 52, "70deg", 5],
  [86, 70, 0.26, 0.04, "-1.6s", 88, "15deg", 6],
  [70, 30, 0.65, 0.12, "-2.4s", 30, "-30deg", 7],
  [34, 86, 0.48, -0.1, "-0.3s", 40, "120deg", 8],
];

const BAND: B[] = [
  [6, 22, 0, 0, "-0s", 59.2, "-20deg", 6],
  [12, 74, 0, 0, "-1.2s", 36.8, "40deg", 7],
  [47, 19, 0, 0, "-0.6s", 27.2, "10deg", 8],
  [61, 88, 0, 0, "-2s", 46.4, "-50deg", 9],
  [96, 26, 0, 0, "-0.9s", 41.6, "70deg", 10],
];

/** Roasted beans that bob in place and drift with the mouse and the scroll. */
export function FloatingBeans({ set = "hero" }: { set?: "hero" | "band" }) {
  const list = set === "hero" ? HERO : BAND;
  return (
    <div className={set === "hero" ? "yh-beans" : "yn-beans"} aria-hidden="true">
      {list.map(([l, t, sp, rs, fd, w, r, n]) => (
        <span key={n} className="yb" style={{ left: `${l}%`, top: `${t}%`, ...vars(set === "hero" ? { "--sp": sp, "--rs": rs, "--fd": fd } : { "--fd": fd }) }}>
          <img src={bean(n)} alt="" style={{ width: w, ...vars({ "--r": r }) }} />
        </span>
      ))}
    </div>
  );
}
