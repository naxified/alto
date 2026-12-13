"use client";

import { useState } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { Torn } from "@/components/shared/Torn";
import { COFFEE_BY_ID } from "@/data/coffees";
import { FREQUENCIES, PLANS } from "@/data/home";
import { vars } from "@/lib/cssVars";
import { money2 } from "@/lib/money";
import { memberPrice, perMonth } from "@/lib/pricing";
import { Split } from "@/components/shared/Split";

/** Three membership plans with a delivery frequency switch. */
export function Membership() {
  const { add, say } = useStore();
  const [freq, setFreq] = useState<number>(2);

  return (
    <section className="mem yme" id="membership" aria-labelledby="mem-h">
      <Torn edge={1} top />
      <div className="yw">
        <div className="shead">
          <div className="rv">
            <h2 id="mem-h" className="yd yme-h" data-in>
              <Split text="Never Run Out" />{" "}
              <em>
                <Split text="of Great Coffee" from={3} />
              </em>
            </h2>
          </div>
          <div className="shead-side rv" style={vars({ "--d": ".1s" })}>
            <p>15% off every bag, free shipping on every delivery and first claim on our rarest small lots. Skip, swap or cancel in one tap.</p>
            <div className="seg" role="radiogroup" aria-label="Delivery frequency">
              {FREQUENCIES.map((n) => (
                <button key={n} className={freq === n ? "on" : ""} role="radio" aria-checked={freq === n} onClick={() => setFreq(n)}>
                  Every {n} weeks
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="plans" data-vp>
          {PLANS.map((p, i) => {
            const price = memberPrice(p.full);
            return (
              <div key={p.id} className={`plan ${p.feat ? "feat" : ""}`} style={vars({ "--i": i, "--len": p.name.length })}>
                {p.feat && <span className="plan-tag">Most popular</span>}
                <div className="plan-top">
                  <span className="plan-ghost" aria-hidden="true">
                    {p.name}
                  </span>
                  <img className="plan-bag" src={COFFEE_BY_ID[p.start].img.cut} alt="" loading="lazy" />
                </div>
                <h3 className="sr">{p.name}</h3>
                <div className="plan-price">
                  <b className="yd">{money2(price)}</b>
                  <s>{money2(p.full)}</s>
                  <span>per delivery</span>
                </div>
                <p className="plan-mo mx-swap" key={freq}>
                  About {money2(perMonth(price, freq))} a month, delivered every {freq} weeks
                </p>
                <ul className="perks">
                  {p.perks.map((k) => (
                    <li key={k}>
                      <Icon name="check" small />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`ybtn ${p.feat ? "ybtn-dark" : ""} btn-block`}
                  onClick={() => {
                    add(p.start, { sub: freq, plan: p.name, price });
                    say(`${p.name} membership added, every ${freq} weeks`);
                  }}
                >
                  <span>Choose {p.name}</span> <Icon name="arrow" small />
                </button>
              </div>
            );
          })}
        </div>
        <div className="mem-foot">
          <span>
            <Icon name="repeat" small />
            Skip or pause from your account
          </span>
          <span>
            <Icon name="truck" small />
            Free shipping, always
          </span>
          <span>
            <Icon name="shield" small />
            Cancel anytime, no fees
          </span>
        </div>
      </div>
    </section>
  );
}
