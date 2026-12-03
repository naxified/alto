"use client";

import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { POSTS } from "@/data/home";
import { MEDIA } from "@/data/media";
import { vars } from "@/lib/cssVars";
import { Split } from "@/components/shared/Split";

/** Three brew guides from the journal. */
export function Journal() {
  const { say } = useStore();
  const soon = (e: React.MouseEvent) => {
    e.preventDefault();
    say("Journal articles are not part of this concept");
  };
  return (
    <section className="yj" id="journal" aria-labelledby="jr-h">
      <div className="yf-head yw">
        <div className="rv">
          <p className="ykick">Journal</p>
          <h2 id="jr-h" className="yd yf-h" data-in>
            <Split text="Brew Like" />{" "}
            <em>
              <Split text="a Roaster" from={2} />
            </em>
          </h2>
        </div>
        <a className="ybtn ybtn-line rv" href="#" onClick={soon}>
          All Articles <Icon name="arrow" small />
        </a>
      </div>
      <div className="yj-grid yw">
        {POSTS.map((j, i) => (
          <a key={j.title} className="yj-c rv" href="#" style={vars({ "--d": `${i * 0.08}s` })} onClick={soon}>
            <div className="yj-img">
              <img src={MEDIA[j.img]} alt={j.alt} loading="lazy" />
              <span className="yj-tag">{j.cat}</span>
            </div>
            <div className="yj-row">
              <h3>{j.title}</h3>
              <span className="ycirc ycirc-s">
                <Icon name="out" small />
              </span>
            </div>
            <span className="yj-time">{j.time}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
