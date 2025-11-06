import { describe, it, expect } from "vitest";
import { getFeed, buildImageUrl } from "../../src/feed/api";

describe("feed smoke test", () => {
  it("generates feed items with provided names", () => {
    const names = ["calm corner", "soft studio", "reading nook", "warm table"];
    const items = getFeed(4, 1, names);

    expect(items.length).toBe(4);
    expect(items[0]).toHaveProperty("url");
    expect(items[0]).toHaveProperty("name");
    expect(items[0].name).toBe("calm corner");
  });
});
