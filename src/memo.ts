import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { renderMemoLine } from "./lib/format.js";

export interface Memo {
  id: number;
  text: string;
  createdAt: string;
}

export function loadMemos(file: string): Memo[] {
  if (!existsSync(file)) {
    return [];
  }
  return JSON.parse(readFileSync(file, "utf-8")) as Memo[];
}

export function addMemo(file: string, text: string): Memo {
  const memos = loadMemos(file);
  const id = memos.length === 0 ? 1 : Math.max(...memos.map((m) => m.id)) + 1;
  const memo: Memo = { id, text, createdAt: new Date().toISOString() };
  memos.push(memo);
  writeFileSync(file, JSON.stringify(memos, null, 2) + "\n", "utf-8");
  return memo;
}

export function listMemos(file: string): Memo[] {
  return loadMemos(file);
}

export function formatMemos(memos: Memo[]): string {
  return memos.map((m) => formatMemoLine(m)).join("\n");
}
