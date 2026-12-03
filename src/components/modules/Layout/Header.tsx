"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { NAV } from "@/lib/nav";
import { useStore } from "./StoreProvider";

/** Wordmark, centred nav and round tools. Turns into a solid espresso bar once the page scrolls. */
export function Header() {
  const { count, bump, open, say } = useStore();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || path !== "/";

  return (
    <header className={`hdr yhdr ${solid ? "solid" : ""}`}>
      <div className="wrap hdr-in">
        <div className="hdr-l">
          <button className="tool menu-btn" aria-label="Open menu" onClick={() => open("menu")}>
            <Icon name="menu" />
          </button>
          <Link className="logo" href="/" aria-label="Alto Coffee, home">
            Alto<sup>COFFEE</sup>
          </Link>
        </div>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) =>
            n.href ? (
              <Link key={n.label} href={n.href} className={n.href.startsWith("/coffee") && path.startsWith("/coffee") ? "on" : undefined}>
                {n.label}
              </Link>
            ) : (
              <a key={n.label} href="#" onClick={(e) => (e.preventDefault(), say(n.note ?? ""))}>
                {n.label}
              </a>
            ),
          )}
        </nav>
        <div className="tools">
          <button className="tool tool-i hide-m" onClick={() => open("search")} aria-label="Search">
            <Icon name="search" />
          </button>
          <button className="tool tool-i hide-m" onClick={() => say("Accounts are turned off in this design concept")} aria-label="Account">
            <Icon name="user" />
          </button>
          <button className="tool hcart" onClick={() => open("cart")} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <Icon name="bag" small />
            <span className="lbl">Cart</span>
            <span className={`cnt ${bump ? "bump" : ""}`} key={`b${bump}`}>
              <span>{count}</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
