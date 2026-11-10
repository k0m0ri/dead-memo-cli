#!/usr/bin/env node
import { addMemo, formatMemos, listMemos } from "./memo.js";

const file = process.env.MEMO_FILE ?? "memos.json";
const [command, ...rest] = process.argv.slice(2);

switch (command) {
  case "add": {
    const text = rest.join(" ").trim();
    if (!text) {
      console.error("usage: memo add <text>");
      process.exit(1);
    }
    const memo = addMemo(file, text);
    console.log(`added #${memo.id}`);
    break;
  }
  case "list": {
    const out = formatMemos(listMemos(file));
    if (out) console.log(out);
    break;
  }
  default:
    console.error("usage: memo <add|list> [text]");
    process.exit(1);
}
