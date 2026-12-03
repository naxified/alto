import { Icon } from "@/components/shared/Icon";
import { stars } from "@/lib/stars";
import type { Coffee } from "@/types/coffee.types";

/** Name, altitude chip, rating, description and tasting notes at the top of the buy column. */
export function CoffeeIntro({ coffee: p }: { coffee: Coffee }) {
  return (
    <>
      <p className="ykick">
        {p.kind} · {p.origin}
      </p>
      <h1 className="yd">{p.name}</h1>
      <div>
        <span className="alt-chip">
          <i>
            <Icon name="out" small />
          </i>
          <span>Grown at {p.altLabel}</span>
        </span>
        <a className="rating" href="#reviews">
          <span className="stars" aria-hidden="true">
            {stars(p.rating).map((s, i) => (
              <i key={i} className={s} />
            ))}
          </span>
          <span>
            {p.rating.toFixed(1)} · {p.reviews} reviews
          </span>
        </a>
      </div>
      <p className="desc">{p.desc}</p>
      <div className="taste" aria-label="Tasting notes">
        {p.notes.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </>
  );
}
