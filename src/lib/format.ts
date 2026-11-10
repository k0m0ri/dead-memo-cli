import type { Memo } from "../memo.js";

export function formatMemoLine(memo: Memo): string {
  return `#${memo.id} [${memo.createdAt}] ${memo.text}`;
}
