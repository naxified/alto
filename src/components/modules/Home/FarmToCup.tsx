import { STEPS } from "@/data/home";
import { MEDIA } from "@/data/media";
import { vars } from "@/lib/cssVars";
import { Split } from "@/components/shared/Split";

/** Four photo steps from the mountain to the mug. */
export function FarmToCup() {
  return (
    <section className="yf" aria-labelledby="yf-h">
      <div className="yf-head yw">
        <div className="rv">
          <p className="ykick">From Farm to Cup</p>
          <h2 id="yf-h" className="yd yf-h" data-in>
            <Split text="Months on the Mountain." />{" "}
            <em>
              <Split text="Days to Your Door." from={4} />
            </em>
          </h2>
        </div>
        <p className="yf-side rv" style={vars({ "--d": ".1s" })}>
          One harvest, four steps, no shortcuts. Every bag names the farm, the altitude and the day we roasted it.
        </p>
      </div>
      <ol className="yf-grid yw" data-vp>
        {STEPS.map((s, i) => (
          <li key={s.title} className="yf-c mx-unveil" data-in data-vp style={vars({ "--i": i })}>
            <img className="mx-par" src={MEDIA[s.img]} alt={s.alt} loading="lazy" />
            <span className="yf-n yd">0{i + 1}</span>
            <div className="yf-cap">
              <h3 className="yd">{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
