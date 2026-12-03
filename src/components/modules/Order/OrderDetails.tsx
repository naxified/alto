import type { ReactNode } from "react";
import { shortDate } from "@/lib/dates";
import { money2 } from "@/lib/money";
import type { Order } from "@/types/order.types";

/** One order: status, timeline, where it ships, the lines and the totals. */
export function OrderDetails({ order: o, actions }: { order: Order; actions?: ReactNode }) {
  return (
    <div className="ord">
      <div className="ord-top">
        <b>{o.number}</b>
        <span className={`ord-pill ${o.status}`}>{o.status}</span>
      </div>
      {o.status !== "cancelled" && (
        <ol className="otl">
          {o.timeline.map((t) => (
            <li key={t.key} className={t.state}>
              {t.label}
            </li>
          ))}
        </ol>
      )}
      <div className="ord-meta">
        <div>
          <span>Roast day</span>
          <p>{shortDate(o.roastDate)}</p>
        </div>
        <div>
          <span>Arrives</span>
          <p>{o.arrives ? `${shortDate(o.arrives.from)} to ${shortDate(o.arrives.to)}` : "Not shipping"}</p>
        </div>
        <div>
          <span>Ships to</span>
          <p>
            {o.fullName}, {o.shipTo.city}, {o.shipTo.state}
          </p>
        </div>
      </div>
      {o.lines.map((l, i) => (
        <div className="line" key={i}>
          <div>
            <b>
              {l.quantity} × {l.coffeeName}
            </b>
            <div className="opt">
              {l.sizeLabel} · {l.grind}
              {l.everyWeeks ? ` · Every ${l.everyWeeks} weeks` : ""}
            </div>
          </div>
          <span>{money2(l.lineTotal)}</span>
        </div>
      ))}
      <div className="co-tot">
        <div>
          <span>Subtotal</span>
          <span>{money2(o.subtotal)}</span>
        </div>
        <div>
          <span>Shipping</span>
          <span>{o.shipping ? money2(o.shipping) : "Free"}</span>
        </div>
        {o.discount > 0 && (
          <div className="save">
            <span>Alto List {o.discountCode}</span>
            <span>−{money2(o.discount)}</span>
          </div>
        )}
        <div className="grand">
          <span>Total</span>
          <span>{money2(o.total)}</span>
        </div>
      </div>
      {actions}
    </div>
  );
}
