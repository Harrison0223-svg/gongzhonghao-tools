# gongzhonghao-tools

Write Markdown, paste into WeChat Official Accounts (公众号) editor with styling intact. Every element gets **atomic inline styles**, so WeChat's sanitizer can't strip them, and `#123`-style text is shielded from WeChat's auto-linking (U+2060 word joiner).

中文：Markdown → 公众号可粘贴的全内联样式 HTML，防清洗、防自动转链。

## Run

```bash
npm install
npm run dev      # local editor with live preview
npm test         # renderer + shield unit tests
npm run build    # static site in dist/
```

## What it does
- Headings, paragraphs, bold/italic/strike, quotes, code blocks, lists, tables (zebra), images (figure + caption), links — all inline-styled (`src/utils/styles.ts`).
- `shieldAutoLinks` stops WeChat turning `#123` into a search link.
- Size calculator and local persistence of your draft.

## Status
v0.1.0: revived from a 2026-01 prototype — now a proper Vite + React + TypeScript project, fixed for marked 15 (inline bold/links/list content was rendering as raw Markdown), tests and CI added.

MIT License.
