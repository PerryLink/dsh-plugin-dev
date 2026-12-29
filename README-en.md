# dsh-plugin-dev

One command for the full DeepSeek Harness plugin developer loop—from scaffolding, static checks, and toolchain diagnostics to isolated smoke testing, pre-submission checks, and upgrades.

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#compatibility) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · **English** · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Configuration](docs/configuration.md) · [Plugin Family](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **3,459** (2026-11-02 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

![dsh-plugin-dev real tool-result card](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*Real screenshot (2026-12-13, `dsh-v0.3.0-rc.1`): DeepSeek Harness Web UI rendering the `bash` tool card for `node bin/dsh-dev.js check`, showing real R1–R18 static check output on a scaffolded demo plugin.*

## Overview

`dsh-plugin-dev` (CLI binary `dsh-dev`) is a thin unified dispatcher for DeepSeek Harness plugin authors. It delegates `new`, `check`, `tools`, and `upgrade` to existing family tools while orchestrating isolated `DSH_HOME` smoke testing (`test`) and five-tier pre-submission validation (`submit`) locally. It is a standalone Node CLI with zero config files and no resident host process.

Community tool, not affiliated with DeepSeek. Canonical repository: [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([Gitee mirror](https://gitee.com/perrylink/dsh-plugin-dev)).

## Quick Start

1. Install globally or run directly with `npx`:

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. Scaffold a new plugin and run static checks:

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. Run isolated smoke tests and pre-submission checks:

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```

## Core Capabilities

- **Six-action unified CLI**: Wraps `new`, `check`, `tools`, `test`, `submit`, and `upgrade` under a single global command.
- **Bundled core sub-tools**: Ships `dsh-plugin-start`, `dsh-plugin-ready`, and `dsh-plugin-tools` as regular npm dependencies so one install covers the loop.
- **Isolated `DSH_HOME` smoke testing**: `dsh-dev test` creates a throwaway `DSH_HOME` to run `add`, `dump-config`, and `remove` (plus optional `--boot`) without touching your real DSH state.
- **Tiered pre-submission validation**: `dsh-dev submit` invokes `entry-validate` when `DSH_STANDARDS_DIR` points to a local `dsh-standards` checkout, falling back to a built-in subset otherwise.

## How It Works

![dsh-plugin-dev dispatch tree and exit codes](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` routes CLI arguments across two branches: four pass-through delegations (`new`, `check`, `tools`, `upgrade`) on the left, and two locally orchestrated workflows (`test` over a throwaway `DSH_HOME` and `submit` over a five-tier validator ladder) on the right, converging on deterministic exit codes (`0`, `1`, `2`, `3`).

## Commands, Tools & UI

| Command | Target | Description |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | Scaffold a new DSH plugin repository |
| `dsh-dev check` | `dsh-plugin-ready` | Run R1–R18 static compliance checks |
| `dsh-dev tools` | `dsh-plugin-tools` | Inspect and diagnose the local developer toolchain |
| `dsh-dev test` | Local orchestrator | Run add / dump-config / remove smoke tests in an isolated `DSH_HOME` (`--boot` optional) |
| `dsh-dev submit` | Local orchestrator | Run pre-submission validation checks |
| `dsh-dev upgrade` | `dsh-codemod` | Locate and invoke version upgrade codemods |

## Configuration

`dsh-plugin-dev` uses no configuration files and does not register a `cordis.patch.yml`. Environment variables such as `DSH_STANDARDS_DIR` and exit code semantics are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Standalone CLI only**: Does not mount into a DSH profile or stay resident in the host process.
- **Profile isolation**: `dsh-dev test` operates strictly inside a newly created temporary `DSH_HOME` directory.
- **External tool prerequisites**: `upgrade` expects `dsh-codemod` to be resolvable, and `test` requires the `dsh` CLI to be installed locally.
- **Binary naming**: Uses `dsh-dev` intentionally so it coexists cleanly with the `dsh-plugin-dev` binary shipped by `dsh-primer`.

## Compatibility

| Requirement | Supported Range |
|---|---|
| Target DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| Runtime Form | Standalone Node ESM CLI (`bin/dsh-dev.js`) |

## Extensions & Advanced Usage

- **CI gating**: Run `npx dsh-plugin-dev check .` and `npx dsh-plugin-dev submit .` in CI pipelines and gate on exit codes (`0` pass, `1` failure, `2` usage error, `3` missing external tool).
- **Full standards checkout**: Point `DSH_STANDARDS_DIR` to a local `dsh-standards` clone to run full `entry-validate` rules during `submit`.
- **Programmatic API**: Import `./src/dev.js` directly in custom release automation scripts.

## FAQ

**Why is the package named `dsh-plugin-dev` while the command is `dsh-dev`?**
`dsh-primer` already ships a `dsh-plugin-dev` binary; exposing `dsh-dev` avoids collisions and keeps everyday invocations short.

**Do I need to add `dsh-plugin-dev` to a DSH profile?**
No. Install it globally with `npm i -g dsh-plugin-dev` or run it via `npx`.

**Does `dsh-dev test` modify my personal DSH profile?**
No. Every run isolates `add`, `dump-config`, and `remove` inside a fresh temporary `DSH_HOME`.

## Ecosystem & Interoperability

`dsh-plugin-dev` serves as the unified CLI entry point for the PerryLink plugin toolchain, connecting [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer), and [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold). Browse the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

```sh
pnpm install
pnpm test
pnpm run coverage
```

Licensed under [Apache-2.0](LICENSE). Report issues at [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues).

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
