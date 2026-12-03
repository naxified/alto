"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { vars } from "@/lib/cssVars";
import { money } from "@/lib/money";
import type { Coffee } from "@/types/coffee.types";

/** Bags on dark colours get light text. */
export const toneOf = (bg: string) => (/^#(1|0)/.test(bg) ? "dk" : "");

/** The price pill with a plus, which adds one 12 oz bag to the cart. */
export function AddPill({ coffee }: { coffee: Coffee }) {
  const { add, added } = useStore();
  return (
    <button
      className={`ys-add ${added === coffee.id ? "done" : ""}`}
      onClick={() => add(coffee.id)}
      aria-label={`Add ${coffee.name} to cart, ${money(coffee.price)}`}
    >
      <span>{money(coffee.price)}</span>
      <i>
        <Icon name="plus" small />
      </i>
    </button>
  );
}

/** A coloured coffee card: altitude, name, origin and the add pill. The whole card links to the coffee. */
export function CoffeeCard({
  coffee,
  className,
  delay,
  index,
  children,
}: {
  coffee: Coffee;
  className: string;
  delay?: string;
  /** Position in a list: folds the card in on scroll, after the ones before it. */
  index?: number;
  children?: ReactNode;
}) {
  const reveal = index !== undefined;
  return (
    <article
      className={`${className} ${toneOf(coffee.bg)}${reveal ? "mx-card" : ""}`}
      data-in={reveal || undefined}
      data-tilt
      style={vars({ "--bg": coffee.bg, "--fg": coffee.fg, ...(delay ? { "--d": delay } : {}), ...(reveal ? { "--i": index } : {}) })}
    >
      <Link className="cf-link" href={`/coffee/${coffee.id}`} aria-label={`${coffee.name}, ${coffee.origin}, view coffee`} />
      {children}
      <div className="ys-info">
        <div>
          <b>{coffee.name}</b>
          <span>{coffee.origin}</span>
        </div>
        <AddPill coffee={coffee} />
      </div>
    </article>
  );
}
