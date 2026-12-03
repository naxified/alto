import { Split, wordCount } from "@/components/shared/Split";
import { CountUp } from "@/components/shared/CountUp";
import { vars } from "@/lib/cssVars";
import type { Coffee } from "@/types/coffee.types";

/** A dark band with the farm facts: altitude, producer, region, variety, process and harvest. */
export function OriginBand({ coffee: p }: { coffee: Coffee }) {
  const facts = [
    ["Altitude", p.altLabel],
    ["Producer", p.producer],
    ["Region", p.region],
    ["Variety", p.variety],
    ["Process", p.process],
    ["Harvest", p.harvest],
  ];
  return (
    <section className="facts-band" aria-labelledby="fx-h">
      <div className="wrap">
        <div className="shead" style={{ marginBottom: 0 }}>
          <div>
            <p className="ykick ykick-l">The Origin</p>
            <h2 id="fx-h" className="yd yp-h" data-in>
              <Split text={`Where ${p.name}`} />{" "}
              <em>
                <Split text="Comes From" from={wordCount(`Where ${p.name}`)} />
              </em>
            </h2>
          </div>
          <div className="shead-side">
            <p style={{ color: "rgba(255,255,255,.7)" }}>{p.desc}</p>
          </div>
        </div>
        <dl className="fgrid mx-facts" data-in>
          {facts.map(([k, v], i) => (
            <div key={k} style={vars({ "--i": i })}>
              <dt>{k}</dt>
              <dd>{k === "Altitude" ? <CountUp value={v} /> : v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
