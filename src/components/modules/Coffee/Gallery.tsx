"use client";

import { useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { gallery } from "@/data/coffeePage";
import type { Coffee } from "@/types/coffee.types";

/** Big photo with arrows and a counter, and a row of thumbnails under it. */
export function Gallery({ coffee }: { coffee: Coffee }) {
  const [gi, setGi] = useState(0);
  const gal = gallery(coffee);
  const go = (d: number) => setGi((gi + d + gal.length) % gal.length);

  return (
    <div className="gal">
      <div className="gal-main">
        <img key={`g${gi}${coffee.id}`} src={gal[gi].img} alt={gal[gi].alt} />
        <span className="gal-badge">
          {gi + 1} / {gal.length}
        </span>
        <div className="gal-nav">
          <button aria-label="Previous image" onClick={() => go(-1)}>
            <Icon name="back" small />
          </button>
          <button aria-label="Next image" onClick={() => go(1)}>
            <Icon name="arrow" small />
          </button>
        </div>
      </div>
      <div className="thumbs">
        {gal.map((g, i) => (
          <button key={g.img} className={i === gi ? "on" : ""} aria-label={`Show image ${i + 1}`} aria-current={i === gi} onClick={() => setGi(i)}>
            <img src={g.img} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
