import { describe, expect, it } from "vitest";
import { money, money2 } from "./money";

describe("money", () => {
  it("drops cents on whole dollars", () => expect(money(19)).toBe("$19"));
  it("keeps cents otherwise", () => expect(money(16.15)).toBe("$16.15"));
  it("always shows cents in money2", () => expect(money2(19)).toBe("$19.00"));
});
