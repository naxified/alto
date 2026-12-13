"use client";

import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { NAV } from "@/lib/nav";
import { useStore } from "./StoreProvider";

export function MobileMenu() {
  const { panel, open, say } = useStore();
  if (panel !== "menu") return null;
  const close = () => open(null);

  return (
    <div className="mnav" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mnav-top">
        <span className="logo">Alto</span>
        <button className="round" style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,.3)" }} aria-label="Close menu" onClick={close}>
          <Icon name="close" />
        </button>
      </div>
      <nav>
        {NAV.map((n) =>
          n.href ? (
            <Link key={n.label} href={n.href} onClick={close}>
              {n.label} <Icon name="arrow" />
            </Link>
          ) : (
            <a key={n.label} href="#" onClick={(e) => (e.preventDefault(), close(), say(n.note ?? ""))}>
              {n.label} <Icon name="arrow" />
            </a>
          ),
        )}
      </nav>
      <p className="small">Free US shipping over $40 · Roasted every Tuesday</p>
    </div>
  );
}
