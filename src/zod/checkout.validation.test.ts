import { describe, expect, it } from "vitest";
import { checkoutSchema, orderLookupSchema } from "./checkout.validation";

const ok = { email: "ana@example.com", fullName: "Ana Park", address1: "1550 Wewatta St", city: "Denver", state: "co", postalCode: "80202" };

describe("checkout form", () => {
  it("accepts a US address and upper-cases the state", () => expect(checkoutSchema.parse(ok).state).toBe("CO"));
  it("rejects a ZIP that is not American", () => expect(checkoutSchema.safeParse({ ...ok, postalCode: "1207" }).success).toBe(false));
  it("reads Alto order numbers", () => expect(orderLookupSchema.parse({ number: " al-7kq2x9 ", email: ok.email }).number).toBe("AL-7KQ2X9"));
});
