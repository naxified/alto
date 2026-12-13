"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { COFFEES } from "@/data/coffees";
import { useStore } from "./StoreProvider";

/** Search coffees by name, origin, kind or tasting note. */
export function SearchPanel() {
  const { panel, open } = useStore();
  const [q, setQ] = useState("");
  if (panel !== "search") return null;

  const term = q.trim().toLowerCase();
  const found = COFFEES.filter((p) => !term || `${p.name} ${p.origin} ${p.kind} ${p.notes.join(" ")}`.toLowerCase().includes(term));
  const close = () => open(null);

  return (
    <>
      <div className="scrim" onClick={close} />
      <div className="search" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Search">
        <div className="wrap">
          <div className="s-row">
            <Icon name="search" />
            <label className="sr" htmlFor="alto-q">
              Search coffee
            </label>
            <input id="alto-q" autoFocus placeholder="Search by name, origin or flavor" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
            <button className="round" aria-label="Close search" onClick={close}>
              <Icon name="close" />
            </button>
          </div>
          <p className="small" style={{ marginTop: 16 }}>
            {term ? `${found.length} ${found.length === 1 ? "coffee" : "coffees"} found` : "All coffees"}
          </p>
          <div className="s-res">
            {found.map((p) => (
              <Link key={p.id} href={`/coffee/${p.id}`} onClick={close}>
                <img src={p.img.mist} alt="" />
                <span>{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
