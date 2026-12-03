"use client";

import { useEffect, useState } from "react";
import { Split } from "@/components/shared/Split";
import { Icon } from "@/components/shared/Icon";
import { QUOTES } from "@/data/home";

/** One big member quote at a time. Moves on by itself every 8 seconds. */
export function MemberReviews() {
  const [qi, setQi] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setQi((i) => (i + 1) % QUOTES.length), 8000);
    return () => window.clearInterval(t);
  }, [qi]);

  const q = QUOTES[qi];
  return (
    <section className="yq" aria-label="What members say">
      <div className="yw yq-in">
        <p className="ykick">What Members Say</p>
        <span className="yq-stars" aria-label="5 out of 5 stars">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <blockquote className="q-text mx-quote" key={`q${qi}`}>
          <Split text={`“${q.text}”`} />
        </blockquote>
        <div className="q-by mx-swap" key={`b${qi}`}>
          <b>{q.name}</b>
          <span>{q.meta}</span>
        </div>
        <div className="q-nav">
          <button className="round" aria-label="Previous review" onClick={() => setQi((qi + QUOTES.length - 1) % QUOTES.length)}>
            <Icon name="back" small />
          </button>
          <div className="q-dots">
            {QUOTES.map((_, i) => (
              <button key={i} className={i === qi ? "on" : ""} aria-label={`Show review ${i + 1}`} onClick={() => setQi(i)} />
            ))}
          </div>
          <button className="round" aria-label="Next review" onClick={() => setQi((qi + 1) % QUOTES.length)}>
            <Icon name="arrow" small />
          </button>
        </div>
        <p className="sample">Sample reviews written for this design concept.</p>
      </div>
    </section>
  );
}
