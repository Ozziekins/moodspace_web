import { describe, it, expect, beforeEach } from "vitest";
import { likes } from "../../src/store/likes";

describe("likes store", () => {
  beforeEach(() => localStorage.clear());

  it("adds, checks, lists and removes liked items", () => {
    const item = { id: 1, name: "calm corner", url: "test.jpg" };

    expect(likes.has(1)).toBe(false);
    likes.add(item);

    expect(likes.has(1)).toBe(true);
    expect(likes.list().length).toBe(1);
    expect(likes.list()[0].name).toBe("calm corner");

    likes.remove(1);
    expect(likes.has(1)).toBe(false);
    expect(likes.list().length).toBe(0);
  });
});
