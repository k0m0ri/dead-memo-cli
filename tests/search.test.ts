import { describe, expect, it } from "vitest";
import type { Memo } from "../src/memo.js";
import { searchMemos } from "../src/search.js";

const memos: Memo[] = [
  { id: 1, text: "buy milk", createdAt: "2026-01-01T00:00:00.000Z" },
  { id: 2, text: "call mom", createdAt: "2026-01-02T00:00:00.000Z" },
  { id: 3, text: "milk tea recipe", createdAt: "2026-01-03T00:00:00.000Z" },
];

describe("searchMemos", () => {
  it("returns memos that start with the query", () => {
    expect(searchMemos(memos, "call").map((m) => m.id)).toEqual([2]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(searchMemos(memos, "zzz")).toEqual([]);
  });

  it("matches the query anywhere in the text (partial match)", () => {
    expect(searchMemos(memos, "milk").map((m) => m.id)).toEqual([1, 3]);
  });
});
