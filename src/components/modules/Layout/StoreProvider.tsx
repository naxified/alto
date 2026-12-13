"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { COFFEE_BY_ID } from "@/data/coffees";
import { addLine, bumpLine, cartCount, cartSubtotal, removeLine } from "@/lib/cartLines";
import { pauseSmoothScroll } from "@/lib/smoothScroll";
import { load, save } from "@/lib/storage";
import type { AddOptions, CartLine } from "@/types/cart.types";
import type { CoffeeId } from "@/types/coffee.types";

type Panel = "cart" | "search" | "menu" | null;

interface Store {
  cart: CartLine[];
  /** False until the saved cart has been read from the browser. */
  ready: boolean;
  count: number;
  subtotal: number;
  /** Goes up on every cart change so the header badge can bounce. */
  bump: number;
  /** The coffee just added, for a short "Added" state on its button. */
  added: CoffeeId | null;
  panel: Panel;
  open: (panel: Panel) => void;
  add: (id: CoffeeId, o?: AddOptions) => void;
  change: (key: string, delta: number) => void;
  remove: (key: string) => void;
  /** Empties the cart, after an order is placed. */
  clear: () => void;
  toast: { msg: string; key: number } | null;
  say: (msg: string) => void;
}

const StoreContext = createContext<Store | null>(null);

/** Cart, panels and toasts shared by every page. The cart lives in the browser so it survives a reload. */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCartState] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [bump, setBump] = useState(0);
  const [added, setAdded] = useState<CoffeeId | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<Store["toast"]>(null);
  const timers = useRef<{ toast?: number; added?: number }>({});
  const path = usePathname();

  // Moving to another page closes any open panel.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setPanel(null);
  }

  // Another tab changed the cart: follow it.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "alto1:cart") return;
      const next = load<CartLine[]>("cart") ?? [];
      setCartState(next.filter((l) => l.id in COFFEE_BY_ID));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const saved = load<CartLine[]>("cart");
    // Only keep lines for coffees that still exist.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setCartState(saved.filter((l) => l.id in COFFEE_BY_ID));
    setReady(true);
  }, []);

  const setCart = useCallback((next: (c: CartLine[]) => CartLine[]) => {
    setCartState((c) => {
      const n = next(c);
      save("cart", n);
      return n;
    });
    setBump((b) => b + 1);
  }, []);

  const say = useCallback((msg: string) => {
    window.clearTimeout(timers.current.toast);
    setToast((t) => ({ msg, key: (t?.key ?? 0) + 1 }));
    timers.current.toast = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback(
    (id: CoffeeId, o?: AddOptions) => {
      setCart((c) => addLine(c, id, o));
      window.clearTimeout(timers.current.added);
      setAdded(id);
      timers.current.added = window.setTimeout(() => setAdded(null), 1600);
      setPanel("cart");
    },
    [setCart],
  );

  const change = useCallback((key: string, delta: number) => setCart((c) => bumpLine(c, key, delta)), [setCart]);
  const remove = useCallback((key: string) => setCart((c) => removeLine(c, key)), [setCart]);
  const clear = useCallback(() => setCart(() => []), [setCart]);

  // Escape closes whichever panel is open, and the page behind it stops scrolling.
  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    pauseSmoothScroll(true);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      pauseSmoothScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearTimeout(t.toast);
      window.clearTimeout(t.added);
    };
  }, []);

  const value = useMemo<Store>(
    () => ({ cart, ready, count: cartCount(cart), subtotal: cartSubtotal(cart), bump, added, panel, open: setPanel, add, change, remove, clear, toast, say }),
    [cart, ready, bump, added, panel, add, change, remove, clear, toast, say],
  );

  return <StoreContext value={value}>{children}</StoreContext>;
}

export function useStore(): Store {
  const s = useContext(StoreContext);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}
