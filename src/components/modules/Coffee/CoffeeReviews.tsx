import { REVIEWS } from "@/data/coffeePage";
import { Split } from "@/components/shared/Split";
import { vars } from "@/lib/cssVars";
import type { Coffee } from "@/types/coffee.types";

/** Three sample reviews for this coffee under its big rating. */
export function CoffeeReviews({ coffee: p }: { coffee: Coffee }) {
  return (
    <section id="reviews" aria-labelledby="rv-h">
      <div className="wrap">
        <div className="shead">
          <div>
            <p className="ykick">Reviews</p>
            <h2 id="rv-h" className="yd yp-h" data-in>
              <Split text={`${p.rating.toFixed(1)} Out of 5.`} />{" "}
              <em>
                <Split text="Cup After Cup." from={4} />
              </em>
            </h2>
          </div>
          <div className="shead-side">
            <p>
              From {p.reviews} sample reviews. 94% would buy {p.name} again.
            </p>
          </div>
        </div>
        <div className="plans">
          {REVIEWS[p.id].map(([text, name, meta], i) => (
            <figure key={name} className="bw mx-card" data-in data-tilt style={{ minHeight: 280, ...vars({ "--i": i }) }}>
              <span className="stars" aria-label="Rated 5 out of 5">
                <i className="on" />
                <i className="on" />
                <i className="on" />
                <i className="on" />
                <i className="on" />
              </span>
              <blockquote className="h-s" style={{ margin: "18px 0 0" }}>
                {text}
              </blockquote>
              <figcaption style={{ marginTop: "auto", paddingTop: 24, fontSize: 14 }}>
                <b>{name}</b>
                <span style={{ color: "var(--ink-3)" }}> · {meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="sample">Sample reviews written for this design concept.</p>
      </div>
    </section>
  );
}
