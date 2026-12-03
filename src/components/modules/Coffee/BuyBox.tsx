"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/modules/Layout/StoreProvider";
import { Icon } from "@/components/shared/Icon";
import { FREE_SHIP, GRINDS, SIZES } from "@/data/coffees";
import { FREQUENCIES } from "@/data/home";
import { useNow } from "@/hooks/useNow";
import { roastLabel } from "@/lib/dates";
import { money, money2 } from "@/lib/money";
import { memberPrice, sizeById, unitPrice } from "@/lib/pricing";
import type { Coffee, Size } from "@/types/coffee.types";
import { CoffeeIntro } from "./CoffeeIntro";
import { Details } from "./Details";
import { StickyBuy } from "./StickyBuy";

/** The right column: what the coffee is, then the choices and the add button. */
export function BuyBox({ coffee: p }: { coffee: Coffee }) {
  const [size, setSize] = useState<Size["id"]>("12oz");
  const [grind, setGrind] = useState<string>("Whole bean");
  const [mode, setMode] = useState<"one" | "sub">("one");
  const [freq, setFreq] = useState<number>(2);

  const unit = unitPrice(p.id, size);
  const sub = memberPrice(unit);
  const [qty, setQty] = useState(1);
  const { add } = useStore();
  const now = useNow();
  const total = (mode === "sub" ? sub : unit) * qty;
  const addIt = () => add(p.id, { size, grind, qty, sub: mode === "sub" ? freq : 0 });
  const buyRef = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const addLabel = `${mode === "sub" ? "Start membership" : "Add to cart"} · ${money2(total)}`;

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

      <div className="cta-row" ref={buyRef}>
        <div className="qty">
          <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>
            <Icon name="minus" small />
          </button>
          <span>{qty}</span>
          <button aria-label="Increase quantity" onClick={() => setQty(Math.min(9, qty + 1))}>
            <Icon name="plus" small />
          </button>
        </div>
        <button className="btn btn-ink" onClick={addIt}>
          <span>{addLabel}</span>
          <Icon name="arrow" small />
        </button>
      </div>
      <div className="assure">
        <span>
          <Icon name="flame" small />
          <span>Roasted {roastLabel(now)}</span>
        </span>
        <span>
          <Icon name="truck" small />
          <span>{total >= FREE_SHIP || mode === "sub" ? "Free US shipping" : "Free shipping over $40"}</span>
        </span>
        <span>
          <Icon name="undo" small />
          <span>Not for you? We replace it</span>
        </span>
      </div>

      <Details coffee={p} />
      <StickyBuy
        coffee={p}
        on={sticky}
        opt={`${sizeById(size).label} · ${grind}${mode === "sub" ? ` · Every ${freq} weeks` : ""}`}
        label={addLabel}
        onAdd={addIt}
      />
    </div>
  );
}
