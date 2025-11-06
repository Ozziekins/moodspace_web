import { describe, it, expect, beforeEach } from "vitest";
import { renderFeed } from "../../src/ui/feed";
import { likes } from "../../src/store/likes";
import type { FeedItem } from "../../src/feed/api";

describe("app integration: feed ↔ likes ↔ ui", () => {
  beforeEach(() => localStorage.clear());

  it("clicking heart toggles saved state and persists to store", () => {
    const root = document.createElement("div");
    const items: FeedItem[] = [
      { id: 101, name: "soft nook", url: "test-101.jpg" },
      { id: 102, name: "warm shelf", url: "test-102.jpg" },
    ];

    const isLiked = (id: number) => likes.has(id);
    const onToggleLike = (item: FeedItem) => {
      if (likes.has(item.id)) likes.remove(item.id);
      else likes.add(item);
    };

    renderFeed(root, items, isLiked, onToggleLike);

    const hearts = root.querySelectorAll<HTMLButtonElement>(".heart");
    expect(hearts.length).toBe(2);

    // click to add heart
    hearts[0].click();
    expect(likes.has(101)).toBe(true);
    expect(likes.list().length).toBe(1);

    // click to remove heart
    hearts[0].click();
    expect(likes.has(101)).toBe(false);
    expect(likes.list().length).toBe(0);
  });
});
