import { describe, expect, it } from "vitest";
import { addLine, bumpLine, cartSubtotal, shipping, toSyncLines } from "./cartLines";

describe("cart lines", () => {
  it("stacks the same coffee and options into one line", () => {
    const cart = addLine(addLine([], "summit"), "summit");
    expect(cart).toHaveLength(1);
    expect(cart[0].qty).toBe(2);
  });

  it("prices a membership bag 15% lower", () => {
    const [line] = addLine([], "hambela", { sub: 2 });
    expect(line.price).toBe(20.4);
    expect(line.opt).toBe("12 oz · Whole bean · Every 2 weeks");
  });

  it("drops a line when its quantity reaches zero", () => {
    const cart = addLine([], "narino");
    expect(bumpLine(cart, cart[0].key, -1)).toEqual([]);
  });

  it("tracks the way to free shipping", () => {
    expect(shipping(cartSubtotal(addLine([], "summit")))).toEqual({ left: 21, pct: 48 });
  });

  it("turns lines into what the API syncs", () => {
    expect(toSyncLines(addLine([], "valley", { size: "2lb", grind: "Espresso", sub: 3 }))).toEqual([
      { coffeeSlug: "valley", sizeCode: "2lb", quantity: 1, grind: "Espresso", everyWeeks: 3 },
    ]);
  });
});
