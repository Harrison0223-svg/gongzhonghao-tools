# Changelog

## Unreleased

- Preview, rich-text copy and HTML export use the same article markup, link rules and inline theme styles. Numeric hashtags are shielded only in article text.

## [0.1.0] - 2026-11-04
### Added
- package.json, Vite/TypeScript build, Vitest tests, GitHub Actions CI, README.
### Fixed
- Renderer targeted the marked token API but parsed no inline content: `**bold**`, links, list/table cell markup came out raw. Now uses `parser.parseInline`.
- Draft persistence no longer needs non-standard `window.persistentStorage` (uses localStorage).
### Changed
- Project moved out of the nested PRD folder to the repo root.
