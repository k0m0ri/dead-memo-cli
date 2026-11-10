import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { addMemo, listMemos } from "../src/memo.js";

let dir: string;
let file: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "memo-test-"));
  file = join(dir, "memos.json");
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe("addMemo", () => {
  it("assigns incrementing ids", () => {
    expect(addMemo(file, "first").id).toBe(1);
    expect(addMemo(file, "second").id).toBe(2);
  });

  it("stores the text", () => {
    const memo = addMemo(file, "hello");
    expect(memo.text).toBe("hello");
  });
});

describe("listMemos", () => {
  it("returns an empty list when no file exists", () => {
    expect(listMemos(file)).toEqual([]);
  });

  it("returns memos in insertion order", () => {
    addMemo(file, "a");
    addMemo(file, "b");
    expect(listMemos(file).map((m) => m.text)).toEqual(["a", "b"]);
  });
});
