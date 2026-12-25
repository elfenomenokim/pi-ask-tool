# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses `MAJOR.MINOR.PATCH`.

## [0.1.2] - 2026-12-26

### Fixed

- Pi 1.12.0 warned on every run that `typebox` must be a peer dependency. It is now one.
- A dialog stayed open when the run was aborted. It now closes and the tool returns `cancelled`.
- `kind: "select"` without options opened an empty list. It now opens a text box.

### Changed

- The READMEs are shorter. Parameters, return values, limits and other ask tools moved to
  `docs/reference.md` and `docs/ko/reference.md`.

## [0.1.1] - 2026-11-22

### Fixed

- `pi install npm:pi-ask-tool` installed the package but Pi did not load it; `package.json` now declares `pi.extensions`. The README install path no longer fails on a missing `extensions/ask-tool` directory.

## [0.1.0] - 2026-11-20

### Fixed

- The `typebox` dependency asked for `^0.34.0`, a version that does not exist; it now asks for `^1.0.0`, the line Pi ships.
- `npm test` pointed `node --test` at a folder; it now names the suite file.

### Added

- Initial release: the `ask` Pi extension (`index.ts`) with `select`, `confirm`
  and `input` dialogs, the no-UI fallback and the `cancelled` path.
- Suite (`tests/ask-tool.test.mjs`), demo (`docs/demo/ask.mjs`) and flow
  diagrams (`docs/diagrams/ask.mmd`, `ask.ko.mmd`).
- English and Korean READMEs, AGENTS.md and community files.
