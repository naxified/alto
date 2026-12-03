import { Torn } from "@/components/shared/Torn";
import { Topo } from "./Topo";

/** Dawn sky, contour lines and the headline. */
export function Hero() {
  return (
    <section className="yh" aria-label="Alto Coffee">
      <div className="yh-sky" aria-hidden="true">
        <div className="yh-dawn" />
        <Topo />
      </div>
      <div className="yh-in yw">
        <div className="yh-copy">
          <h1 className="yd yh-h">
            <span className="ln">
              <span style={{ "--d": ".15s" } as React.CSSProperties}>Rare Coffee From</span>
            </span>
            <span className="ln">
              <span style={{ "--d": ".28s" } as React.CSSProperties}>
                <em>Above the Clouds</em>
              </span>
            </span>
          </h1>
          <p className="yh-p rise" style={{ "--d": ".5s" } as React.CSSProperties}>
            Rare single-origin lots from farms above 1,800 meters, where cold nights build a sweeter cherry. Roasted on Tuesday, at your door by Thursday.
          </p>
        </div>
      </div>
      <Torn edge={0} />
    </section>
  );
}
