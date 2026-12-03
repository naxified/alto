import { describe, expect, it } from "vitest";
import { listSchema } from "./list.validation";

describe("Alto List sign-up", () => {
  it("accepts and tidies an email", () => expect(listSchema.parse({ email: " Ana@Example.com " }).email).toBe("ana@example.com"));
  it("explains a bad email", () => expect(listSchema.safeParse({ email: "ana@" }).error?.issues[0].message).toMatch(/valid email/));
});
