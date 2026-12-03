"use client";

import { useState } from "react";
import { GRINDS, SIZES } from "@/data/coffees";
import { money } from "@/lib/money";
import { unitPrice } from "@/lib/pricing";
import type { Coffee, Size } from "@/types/coffee.types";
import { CoffeeIntro } from "./CoffeeIntro";

/** The right column: what the coffee is, then the choices and the add button. */
export function BuyBox({ coffee: p }: { coffee: Coffee }) {
  const [size, setSize] = useState<Size["id"]>("12oz");
  const [grind, setGrind] = useState<string>("Whole bean");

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
    </div>
  );
}
