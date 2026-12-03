import { CoffeeCard } from "@/components/shared/CoffeeCard";
import { COFFEES } from "@/data/coffees";
import type { Coffee } from "@/types/coffee.types";

/** The other four coffees as coloured cards. */
export function MoreCoffees({ coffee }: { coffee: Coffee }) {
  return (
    <section className="sec" aria-labelledby="more-h">
      <div className="wrap">
        <div className="shead">
          <div>
            <p className="ykick">Keep Exploring</p>
            <h2 id="more-h" className="yd yp-h">
              More Mountains <em>to Taste</em>
            </h2>
          </div>
        </div>
        <div className="range">
          {COFFEES.filter((c) => c.id !== coffee.id).map((c, i) => (
            <CoffeeCard key={c.id} coffee={c} className="cf yp-card rv" delay={`${i * 0.08}s`}>
              <span className="ys-alt">Grown at {c.alt.toLocaleString("en-US")} m</span>
              <img className="cf-bag" src={c.img.cut} alt={`Alto ${c.name} coffee bag`} loading="lazy" />
            </CoffeeCard>
          ))}
        </div>
      </div>
    </section>
  );
}
