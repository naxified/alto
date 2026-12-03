"use client";

import type { Coffee } from "@/types/coffee.types";
import { CoffeeIntro } from "./CoffeeIntro";

/** The right column: what the coffee is, then the choices and the add button. */
export function BuyBox({ coffee }: { coffee: Coffee }) {
  return (
    <div className="info">
      <CoffeeIntro coffee={coffee} />
    </div>
  );
}
