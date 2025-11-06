import { describe, it, expect } from "vitest";
import { randomName } from "../../src/design/names";

describe("name generator", () => {
  it("returns a non-empty lowercase string", () => {
    const name = randomName();
    expect(typeof name).toBe("string");
    expect(name.length).toBeGreaterThan(0);
    expect(name).toMatch(/^[a-z ]+$/);
  });
});
