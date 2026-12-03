import { BREWS } from "@/data/coffeePage";
import { vars } from "@/lib/cssVars";
import { Split } from "@/components/shared/Split";

/** Three recipes we dial in on roast day. */
export function BrewGuide() {
  return (
    <section className="sec" aria-labelledby="brew-h">
      <div className="wrap">
        <div className="shead">
          <div>
            <p className="ykick">Brew Guide</p>
            <h2 id="brew-h" className="yd yp-h" data-in>
              <Split text="Brew It" />{" "}
              <em>
                <Split text="Like We Do" from={2} />
              </em>
            </h2>
          </div>
          <div className="shead-side">
            <p>Three recipes we dial in on roast day. Go finer for more sweetness, coarser if the cup turns bitter.</p>
          </div>
        </div>
        <div className="brew">
          {BREWS.map((b, i) => (
            <div key={b.title} className="bw mx-card" data-in data-tilt style={vars({ "--i": i })}>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
              <dl>
                <div>
                  <dt>Coffee</dt>
                  <dd>{b.a}</dd>
                </div>
                <div>
                  <dt>Water</dt>
                  <dd>{b.b}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{b.c}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
