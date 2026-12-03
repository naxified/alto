import { describe, expect, it } from "vitest";
import { nextRoastDay } from "./dates";

describe("roast day", () => {
  it("moves a Thursday to the next Tuesday", () => expect(nextRoastDay(new Date(2026, 11, 3).getTime()).getDate()).toBe(8));
  it("moves a Tuesday a full week on", () => expect(nextRoastDay(new Date(2026, 11, 8).getTime()).getDate()).toBe(15));
});
