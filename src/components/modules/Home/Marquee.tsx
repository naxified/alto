import { TICK, TICK2 } from "@/data/home";

/** Two crossing bands that scroll in opposite directions. */
export function Marquee() {
  return (
    <div className="ym" aria-hidden="true" data-vp>
      <div className="ym-band ym-a">
        <div className="ym-track">
          {[...TICK, ...TICK].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
      <div className="ym-band ym-b">
        <div className="ym-track">
          {[...TICK2, ...TICK2].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
