import { FREE_SHIP } from "@/data/coffees";
import type { CartLine } from "@/types/cart.types";

/** Flat US shipping under the free shipping line. */
export const SHIPPING_FEE = 6;

/** Alto List codes take this share off one-time bags. */
export const LIST_DISCOUNT = 0.1;

const cents = (n: number) => Math.round(n * 100) / 100;

/**
 * The totals shown before the order is placed. The API prices the order again,
 * so these only have to match it, not be trusted by it.
 */
export function checkoutTotals(cart: CartLine[], codeApplied: boolean) {
  const subtotal = cents(cart.reduce((a, l) => a + l.qty * l.price, 0));
  const member = cart.some((l) => (l.sub ?? 0) > 0);
  const oneOff = cart.filter((l) => !l.sub).reduce((a, l) => a + l.qty * l.price, 0);
  const shipping = member || subtotal >= FREE_SHIP ? 0 : SHIPPING_FEE;
  // Members already save 15%, so the list code only touches one-time bags.
  const discount = codeApplied ? cents(oneOff * LIST_DISCOUNT) : 0;
  return { subtotal, shipping, discount, total: cents(subtotal + shipping - discount) };
}
