"use client";

import { useState } from "react";
import { GRINDS, SIZES } from "@/data/coffees";
import { FREQUENCIES } from "@/data/home";
import { money, money2 } from "@/lib/money";
import { memberPrice, unitPrice } from "@/lib/pricing";
import type { Coffee, Size } from "@/types/coffee.types";
import { CoffeeIntro } from "./CoffeeIntro";

/** The right column: what the coffee is, then the choices and the add button. */
export function BuyBox({ coffee: p }: { coffee: Coffee }) {
  const [size, setSize] = useState<Size["id"]>("12oz");
  const [grind, setGrind] = useState<string>("Whole bean");
  const [mode, setMode] = useState<"one" | "sub">("one");
  const [freq, setFreq] = useState<number>(2);

  const unit = unitPrice(p.id, size);
  const sub = memberPrice(unit);

  return (
    <div className="info">
      <CoffeeIntro coffee={p} />

      <div className="opt-h">
        Size <span>{size === "12oz" ? "About 22 cups" : "About 54 cups"}</span>
      </div>
      <div className="opts" role="radiogroup" aria-label="Size">
        {SIZES.map((z) => (
          <button key={z.id} className={`opt ${size === z.id ? "on" : ""}`} role="radio" aria-checked={size === z.id} onClick={() => setSize(z.id)}>
            {z.label}
            <small>{money(unitPrice(p.id, z.id))}</small>
          </button>
        ))}
      </div>
      <div className="opt-h">
        Grind <span>Ground fresh, the day we roast</span>
      </div>
      <div className="opts" role="radiogroup" aria-label="Grind">
        {GRINDS.map((g) => (
          <button key={g} className={`opt ${grind === g ? "on" : ""}`} role="radio" aria-checked={grind === g} onClick={() => setGrind(g)}>
            {g}
          </button>
        ))}
      </div>

      <div className="buy" role="radiogroup" aria-label="Purchase option">
        <button className={`bo ${mode === "one" ? "on" : ""}`} role="radio" aria-checked={mode === "one"} onClick={() => setMode("one")}>
          <span className="rd" />
          <span>
            <b>One-time purchase</b>
            <small>Ships within 48 hours of roasting</small>
          </span>
          <span className="pr">{money2(unit)}</span>
        </button>
        <div
          className={`bo ${mode === "sub" ? "on" : ""}`}
          style={{ display: "block", cursor: "pointer" }}
          role="radio"
          aria-checked={mode === "sub"}
          tabIndex={0}
          onClick={() => setMode("sub")}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setMode("sub")}
        >
          <div style={{ display: "grid", gridTemplateColumns: "22px 1fr auto", gap: 14, alignItems: "center" }}>
            <span className="rd" />
            <span>
              <b>
                Membership<span className="save">Save 15%</span>
              </b>
              <small>Free shipping. Skip or cancel anytime.</small>
            </span>
            <span className="pr">
              {money2(sub)}
              <s>{money2(unit)}</s>
            </span>
          </div>
          {mode === "sub" && (
            <div className="freq" style={{ marginLeft: 36 }}>
              {FREQUENCIES.map((n) => (
                <button
                  key={n}
                  className={freq === n ? "on" : ""}
                  onClick={(e) => {
                    e.stopPropagation();
                    setFreq(n);
                  }}
                >
                  Every {n} weeks
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
