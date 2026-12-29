# Changelog

## [Unreleased]

## [0.3.17] - 2026-12-29

- docs: clarify the naming split between this npm `dsh-plugin-dev` package and the bundled `dsh-plugin-dev` CLI inside `dsh-primer`, and normalize the marketplace install section.

## [0.3.16] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.3.15] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.3.14] - 2026-12-24

### Changed

- chore(git): ignore and untrack node_modules
- chore(deps): align dsh-plugin-ready/start/tools pins to latest local versions

## [0.3.13] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.3.12] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.3.11] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.3.10] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

- Compatibility: accept DeepSeek Harness 0.3.x in `engines.dsh` (`<0.3.0` widened to `<0.4.0-0`); 0.2.x support unchanged.

### Fixed

- Docs: unify the five READMEs to the same 10 H2 sections (merge the duplicated family sections in `README-en/es/pt` and move the license last) and add the missing current-version line to all five. No code/API change.

## [0.3.9] - 2026-12-13

### Changed

- Docs: the README image is now a **real tool-result-card screenshot** (`docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png`), captured from the DeepSeek Harness Web UI after really running `node bin/dsh-dev.js check /tmp/cli-card-demo` in this repository against a demo-plugin skeleton created by `dsh-dev new`. The session is a host-validated v4 fixture built from the genuine command output, rendered under an isolated `DSH_HOME` and captured with Playwright; `capture.json` and `screenshots.json` record the command, selectors, assertions and sha256. The generated hero artwork remains available for old links.

## [0.3.8] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).

## [0.3.7] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.3.6] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.3.5] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.3.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.3.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## 0.3.2 (2026-11-03)
- Align with DeepSeek Harness 0.2.2-alpha.3: require Node >=24.9.0.
- Bump `dsh-plugin-tools` to 0.2.2.
- Verified: `npm test` 10/10.

## 0.3.1 (2026-11-03)
- `upgrade` delegates to `dsh-codemod`, not deprecated `dsh-plugin-upgrade`.

## 0.3.0 (2026-11-03)
- Add `dsh-evidence/1` output to `dsh-dev test`; submit accepts it.

## 0.2.5 (2026-11-02)
- Vendor canonical 65a5264 checker; pass through `--host-version`.

## 0.2.4 (2026-11-02)
- Vendor the full `entry-validate` checker (dsh-plugin-spec@70d9007) for offline submits.
- `--boot` now probes `dsh --profile test --no-open --port 0` for a URL; no URL = blocked.
- C4 is engines-first; C3 is FLOW-only (`not-applicable`).

## 0.2.3
- C4 engines-first in the compat fallback.
- Auto-detect `dsh-plugin-spec`; C3 flow-only.

## 0.2.2
- `test` uses a temporary DSH_HOME: add → dump-config → remove.
- `submit` detects a standards checkout or runs a compat subset.

## 0.2.1
- Initial unified dispatcher.
