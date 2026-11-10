import type { Memo } from "../memo.js";

export function renderMemoLine(memo: Memo): string {
  return `#${memo.id} [${memo.createdAt}] ${memo.text}`;
}
