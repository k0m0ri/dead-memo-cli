# Design: memo-search

## 概要

`src/search.ts` に `searchMemos(memos, query)` を追加し、`src/index.ts` に `search` サブコマンドを追加する。

## 検索方式

メモ本文が query で **始まる** もののみを返す（**前方一致**、`String.prototype.startsWith` を使用）。
前方一致にすることで実装を単純に保ち、将来のインデックス化にも対応しやすくする。

## インターフェース

```ts
export function searchMemos(memos: Memo[], query: string): Memo[];
```

## 出力

既存の一覧表示と同じ1行フォーマットで出力する。
