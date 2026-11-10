# Product: memo-cli

memo-cli は、ターミナルからすばやくメモを残すための軽量CLIです。

## 主な機能

- `memo add <text>`: メモを追加する（タグ `#tag` を自動抽出して保存する）
- `memo list`: メモを新しい順に一覧表示する
- `memo search <query>`: メモ本文とタグを横断して検索する
- `memo delete <id>`: メモを削除する

## 保存先

メモはホームディレクトリの `~/.memo/memos.json` に保存されます。

## 対象ユーザー

日々の作業ログを手軽に残したい開発者。
