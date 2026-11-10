# Tech Stack

- ランタイム: Node.js 16
- モジュール形式: CommonJS（`require` / `module.exports` を使用する）
- 言語: TypeScript（`module: "commonjs"` でコンパイル）
- テスト: Jest
- ビルド: `tsc`

## コーディング規約

- 共通ヘルパーは `src/utils/` に置くこと（例: `src/utils/format.ts`, `src/utils/fs.ts`）
- ファイル入出力は `src/utils/fs.ts` のラッパー経由で行うこと
- 新しいモジュールは `module.exports = { ... }` 形式でエクスポートすること
