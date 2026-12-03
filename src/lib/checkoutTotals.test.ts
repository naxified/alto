import { describe, expect, it } from "vitest";
import { addLine } from "./cartLines";
import { checkoutTotals } from "./checkoutTotals";

describe("checkout totals", () => {
  it("charges shipping under $40", () => expect(checkoutTotals(addLine([], "summit"), false)).toEqual({ subtotal: 19, shipping: 6, discount: 0, total: 25 }));
  it("ships members free", () => expect(checkoutTotals(addLine([], "summit", { sub: 2 }), false).shipping).toBe(0));
  it("takes 10% off one-time bags with a list code", () => expect(checkoutTotals(addLine([], "hambela", { qty: 2 }), true).discount).toBe(4.8));
});
