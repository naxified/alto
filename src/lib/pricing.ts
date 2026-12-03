import { COFFEE_BY_ID, MEMBER_SAVING, SIZES } from "@/data/coffees";
import type { CoffeeId, Size } from "@/types/coffee.types";

export function sizeById(id: Size["id"]): Size {
  return SIZES.find((s) => s.id === id) ?? SIZES[0];
}

/** One bag at a size, rounded to whole dollars like the menu. */
export function unitPrice(id: CoffeeId, size: Size["id"] = "12oz"): number {
  return Math.round(COFFEE_BY_ID[id].price * sizeById(size).k);
}

/** The same bag with the membership saving. */
export function memberPrice(unit: number): number {
  return Math.round(unit * (1 - MEMBER_SAVING) * 100) / 100;
}

/** Rough monthly spend for a delivery price and a frequency in weeks. */
export function perMonth(price: number, weeks: number): number {
  return (price * 4.33) / weeks;
}
