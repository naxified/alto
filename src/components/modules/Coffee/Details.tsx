"use client";

import { useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { ACCORDION } from "@/data/coffeePage";
import type { Coffee } from "@/types/coffee.types";

/** Tasting, origin and shipping details. One panel open at a time; the first starts open. */
export function Details({ coffee }: { coffee: Coffee }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">
      {ACCORDION.map((a, i) => {
        const on = open === i;
        return (
          <div key={a.title} className={`acc-i ${on ? "on" : ""}`}>
            <button className="acc-h" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              {a.title}
              <span className="pm">
                <Icon name="plus" small />
              </span>
            </button>
            {on && (
              <div className="acc-b">
                {a.paras(coffee).map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
