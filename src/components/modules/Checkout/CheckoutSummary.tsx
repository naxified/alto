"use client";

import { COFFEE_BY_ID } from "@/data/coffees";
import type { checkoutTotals } from "@/lib/checkoutTotals";
import { money2 } from "@/lib/money";
import type { CartLine } from "@/types/cart.types";

interface Props {
  cart: CartLine[];
  totals: ReturnType<typeof checkoutTotals>;
  code: string | null;
}

/** The sticky order summary beside the checkout form. */
export function CheckoutSummary({ cart, totals, code }: Props) {
  return (
    <aside className="co-sum" aria-label="Order summary">
      <h3>Your order</h3>
      {cart.map((l) => (
        <div className="line" key={l.key}>
          <div className="th">
            <img src={COFFEE_BY_ID[l.id].img.mist} alt="" />
            <span className="qty-dot">{l.qty}</span>
          </div>
          <div>
            <b>{l.name}</b>
            <div className="opt">{l.opt}</div>
          </div>
          <span className="pr">{money2(l.qty * l.price)}</span>
        </div>
      ))}
      <div className="co-tot">
        <div>
          <span>Subtotal</span>
          <span>{money2(totals.subtotal)}</span>
        </div>
        <div>
          <span>Shipping</span>
          <span>{totals.shipping ? money2(totals.shipping) : "Free"}</span>
        </div>
        {totals.discount > 0 && (
          <div className="save">
            <span>Alto List {code}</span>
            <span>−{money2(totals.discount)}</span>
          </div>
        )}
        <div className="grand">
          <span>Total</span>
          <span>{money2(totals.total)}</span>
        </div>
      </div>
    </aside>
  );
}
