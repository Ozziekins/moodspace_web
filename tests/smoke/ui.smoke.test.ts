import { describe, it, expect } from "vitest";
import { renderFeed } from "../../src/ui/feed";

describe("ui smoke test", () => {
  it("renders empty feed without crashing", () => {
    const root = document.createElement("div");
    renderFeed(root, [], () => false, () => {});
    expect(root.innerHTML).toBe("");
  });
});
