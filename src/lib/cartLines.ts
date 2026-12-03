import { COFFEE_BY_ID, FREE_SHIP } from "@/data/coffees";
import { memberPrice, sizeById, unitPrice } from "@/lib/pricing";
import type { AddOptions, CartLine } from "@/types/cart.types";
import type { CoffeeId } from "@/types/coffee.types";
import type { SyncLine } from "@/types/order.types";

/** Adds a bag or a membership, stacking onto a matching line. */
export function addLine(cart: CartLine[], id: CoffeeId, o: AddOptions = {}): CartLine[] {
  const coffee = COFFEE_BY_ID[id];
  const size = sizeById(o.size ?? "12oz");
  const base = unitPrice(id, size.id);
  const price = o.price ?? (o.sub ? memberPrice(base) : base);
  const grind = o.grind ?? "Whole bean";
  const key = [id, size.id, o.sub ?? 0, o.grind ?? "", o.plan ?? ""].join("|");
  const qty = o.qty ?? 1;

  if (cart.some((l) => l.key === key)) return cart.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));

  const name = o.plan ? `${o.plan} membership` : coffee.name;
  const opt = o.plan ? `Starts with ${coffee.name} · Every ${o.sub} weeks` : `${size.label} · ${grind}${o.sub ? ` · Every ${o.sub} weeks` : ""}`;
  return [...cart, { key, id, name, opt, price, qty, size: size.id, grind, sub: o.sub ?? 0 }];
}

/** Changes a line's quantity by delta and drops it at zero. */
export function bumpLine(cart: CartLine[], key: string, delta: number): CartLine[] {
  return cart.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0);
}

export function removeLine(cart: CartLine[], key: string): CartLine[] {
  return cart.filter((l) => l.key !== key);
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((a, l) => a + l.qty, 0);
}

export function cartSubtotal(cart: CartLine[]): number {
  return cart.reduce((a, l) => a + l.qty * l.price, 0);
}

/** How far the cart is from free shipping, as dollars left and a 0 to 100 bar. */
export function shipping(subtotal: number) {
  return { left: Math.max(0, FREE_SHIP - subtotal), pct: Math.min(100, Math.round((subtotal / FREE_SHIP) * 100)) };
}

/** The browser cart as the API wants it. Old lines saved before sizes were kept fall back to 12 oz whole bean. */
export function toSyncLines(cart: CartLine[]): SyncLine[] {
  return cart.map((l) => ({ coffeeSlug: l.id, sizeCode: l.size ?? "12oz", quantity: l.qty, grind: l.grind ?? "Whole bean", everyWeeks: l.sub ?? 0 }));
}
