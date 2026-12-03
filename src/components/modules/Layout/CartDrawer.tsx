"use client";

import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { COFFEE_BY_ID } from "@/data/coffees";
import { shipping } from "@/lib/cartLines";
import { money, money2 } from "@/lib/money";
import type { CoffeeId } from "@/types/coffee.types";
import { useStore } from "./StoreProvider";

const SUGGEST: CoffeeId[] = ["hambela", "summit", "narino", "kirinyaga"];

/** Slide-in cart with the free shipping bar, line steppers and two coffee suggestions. */
export function CartDrawer() {
  const { cart, count, subtotal, panel, open, add, change, remove, say } = useStore();
  if (panel !== "cart") return null;

  const { left, pct } = shipping(subtotal);
  const inCart = new Set(cart.map((l) => l.id));
  const recs = SUGGEST.filter((id) => !inCart.has(id)).slice(0, 2);
  const close = () => open(null);

  return (
    <>
      <div className="scrim" onClick={close} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="dr-head">
          <h2>Your cart</h2>
          <button className="round" aria-label="Close cart" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className="ship">
          <span>{count === 0 ? "Free US shipping on orders over $40" : left > 0 ? `${money2(left)} away from free shipping` : "Free shipping unlocked"}</span>
          <div className={`ship-bar ${left > 0 ? "" : "full"}`}>
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="dr-body">
          {count === 0 && (
            <div className="empty">
              <b>Nothing here yet</b>
              <p>Start with Summit, our everyday coffee.</p>
              <Link className="btn btn-ink" href="/coffee/summit" onClick={close}>
                Shop coffee
              </Link>
            </div>
          )}
          {cart.map((l) => (
            <div className="line" key={l.key}>
              <div className="th">
                <img src={COFFEE_BY_ID[l.id].img.mist} alt="" />
              </div>
              <div>
                <b>{l.name}</b>
                <span className="lopt">{l.opt}</span>
                <div className="qty">
                  <button aria-label="Decrease" onClick={() => change(l.key, -1)}>
                    <Icon name="minus" small />
                  </button>
                  <span>{l.qty}</span>
                  <button aria-label="Increase" onClick={() => change(l.key, 1)}>
                    <Icon name="plus" small />
                  </button>
                </div>
              </div>
              <div>
                <span className="tot">{money2(l.qty * l.price)}</span>
                <button className="rm" onClick={() => (remove(l.key), say(`${l.name} removed`))}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="sugg">
            <h4>{count ? "Pairs well with" : "Most loved"}</h4>
            {recs.map((id) => {
              const p = COFFEE_BY_ID[id];
              return (
                <div className="sg" key={id}>
                  <div className="th">
                    <img src={p.img.mist} alt="" />
                  </div>
                  <div>
                    <b>{p.name}</b>
                    <span>
                      {p.origin} · {money(p.price)}
                    </span>
                  </div>
                  <button onClick={() => add(id)}>Add</button>
                </div>
              );
            })}
          </div>
        </div>
        {count > 0 && (
          <div className="dr-foot">
            <div className="dr-row">
              <span>Subtotal</span>
              <b>{money2(subtotal)}</b>
            </div>
            <button className="btn btn-ink btn-block" onClick={() => say("Checkout is turned off in this design concept")}>
              <span>Checkout</span>
              <Icon name="arrow" small />
            </button>
            <p className="small">Taxes and shipping calculated at checkout.</p>
          </div>
        )}
      </aside>
    </>
  );
}
