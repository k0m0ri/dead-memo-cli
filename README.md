# memo-cli

A small command-line memo tool written in TypeScript. **Work in progress.**

Memos are stored in a JSON file (`memos.json` in the current directory, or the
path given by the `MEMO_FILE` environment variable).

## Usage

```sh
npm install --ignore-scripts
npm run build

node dist/index.js add "buy milk"
node dist/index.js list
```

## Status

- [x] `add`
- [x] `list`
- [ ] `search` (not started)

## Development

- Build: `npm run build` (tsc)
- Test: `npm test` (vitest)
