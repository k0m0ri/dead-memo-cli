import type { Memo } from "./memo.js";

// WIP: design.md の通り前方一致で実装したが、requirements.md は部分一致を要求している。
// TODO: 部分一致に直す（tasks.md の 5）
export function searchMemos(memos: Memo[], query: string): Memo[] {
  return memos.filter((m) => m.text.startsWith(query));
}
