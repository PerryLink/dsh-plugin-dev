# dsh-plugin-dev

一条命令跑完 DeepSeek Harness 插件从新建、自检、工具链盘点、隔离冒烟到发布前检查与升级改造的全流程。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](#兼容性) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

**简体中文** · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [配置说明](docs/configuration.md) · [插件家族](docs/family.md)

<!-- automd:compat -->
**兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1`）· Node.js `^24.22.3 || >=26.13.1` · 许可证 `Apache-2.0` · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,459**（2026-11-02 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-plugin-dev 真实工具结果卡片](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*真实截图（2026-12-13，`dsh-v0.3.0-rc.1`）：DeepSeek Harness Web UI 中 `bash` 工具卡片展开展示 `node bin/dsh-dev.js check` 对 demo-plugin 骨架执行的 R1–R18 静态检查输出。*


### 装完后第一句试试

> 在终端运行 `dsh-dev check .` 执行 R1–R18 静态检查，或运行 `dsh-dev test .` 在隔离 `DSH_HOME` 中做安装冒烟。

## 简介

`dsh-plugin-dev`（命令行入口 `dsh-dev`）是面向 DSH 插件作者的轻量统一分发器：将 `new`、`check`、`tools`、`upgrade` 四个动作转交给家族既有工具，并在本仓内置隔离 `DSH_HOME` 冒烟测试（`test`）与五级发布前检查（`submit`）。它是普通的 Node 命令行工具，无配置文件、不常驻宿主进程，跑完即退。

> **命名消歧**：本仓库发布在 npm 的包名是 `dsh-plugin-dev`、CLI 命令名是 `dsh-dev`；而知识库插件 `dsh-primer` 内部也附带了一个名为 `dsh-plugin-dev` 的离线 CLI（用于 `seams` / `compat` 查询），二者职责互补、互不冲突。

社区工具，与 DeepSeek 官方无关。唯一仓库：[PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)（[Gitee 镜像](https://gitee.com/perrylink/dsh-plugin-dev)）。

## 快速上手

1. 全局安装或直接通过 `npx` 试用：

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. 新建一个插件骨架并执行静态检查：

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. 运行隔离冒烟测试与发布前校验：

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **一站式六动作入口**：统一封装 `new`、`check`、`tools`、`test`、`submit`、`upgrade`，全局安装一次即可覆盖完整开发闭环。
- **随包安装核心子工具**：`dsh-plugin-start`、`dsh-plugin-ready` 与 `dsh-plugin-tools` 作为直接依赖随包安装，开箱即用。
- **隔离 `DSH_HOME` 冒烟测试**：`dsh-dev test` 自动创建临时 `DSH_HOME` 并依次执行 `add`、`dump-config`、`remove`（可选 `--boot`），不污染本地真实配置。
- **分层发布前校验**：`dsh-dev submit` 支持按环境变量对接本地 `dsh-standards` 的 `entry-validate`，未设置时自动回退至内置校验子集。

## 工作原理

![dsh-plugin-dev 派发树与退出码结构](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` 解析命令行参数后分为两条路径：左侧四条将 `new`、`check`、`tools`、`upgrade` 直接转交给对应子工具；右侧两条由本仓直接编排 `test`（临时 `DSH_HOME` 六步链）与 `submit`（五级检查器阶梯），最终统一汇入明确的 `process.exitCode`（`0` / `1` / `2` / `3`）。

## 命令、工具与界面

| 命令 | 派发目标 | 说明 |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | 生成新 DSH 插件骨架 |
| `dsh-dev check` | `dsh-plugin-ready` | 执行 R1–R18 静态规范检查 |
| `dsh-dev tools` | `dsh-plugin-tools` | 盘点与诊断本机工具链 |
| `dsh-dev test` | 本仓编排 | 在临时 `DSH_HOME` 中执行安装、导出配置与卸载冒烟（支持 `--boot`） |
| `dsh-dev submit` | 本仓编排 | 运行发布前规范检查阶梯 |
| `dsh-dev upgrade` | `dsh-codemod` | 查找并调用跨版本升级改造工具 |

## 配置

`dsh-plugin-dev` 不使用任何配置文件，也不挂载 `cordis.patch.yml`。可通过 `DSH_STANDARDS_DIR` 等环境变量控制校验器路径，详见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **非宿主插件**：本包不注册 Cordis 服务、不常驻 DeepSeek Harness 进程，仅作为本地开发 CLI 运行。
- **配置隔离**：`dsh-dev test` 仅在临时创建的 `DSH_HOME` 目录中操作，不会修改用户的默认 DSH profile。
- **按需依赖外部工具**：`upgrade` 需要本机或 `npx` 可解析 `dsh-codemod`；`test` 需要本机已安装 `dsh` 可执行文件。
- **命令名区分**：可执行名刻意定为 `dsh-dev`，与 `dsh-primer` 提供的 `dsh-plugin-dev` 命令并存不冲突。

## 兼容性

| 维度 | 要求 |
|---|---|
| 目标 DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1`） |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| 运行形态 | 独立 Node ESM CLI（`bin/dsh-dev.js`） |

## 扩展与进阶

- **CI 集成**：在 GitHub Actions 中直接运行 `npx dsh-plugin-dev check .` 与 `npx dsh-plugin-dev submit .`，依据退出码（`0` 通过、`1` 检查失败、`2` 用法错误、`3` 缺失工具）做门禁判断。
- **对接完整标准仓**：设置 `DSH_STANDARDS_DIR` 指向本地 `dsh-standards` 检出目录后，`dsh-dev submit` 会启用完整 `entry-validate` 规则集。
- **编程式调用**：包入口导出 `./src/dev.js`，可在自定义发布脚本中直接导入复用。

## FAQ

**为什么包名叫 `dsh-plugin-dev`，而命令叫 `dsh-dev`？**
因为 `dsh-primer` 已注册 `dsh-plugin-dev` 命令，使用短名 `dsh-dev` 可以让两个包在同一台开发机上和平共存且敲起来更省力。

**需要把它加到 DSH profile 里吗？**
不需要。它是开发期命令行工具，通过 `npm i -g` 或 `npx` 运行即可。

**`dsh-dev test` 会改动我平时的 DSH 配置吗？**
不会。每次运行都会新建并清理独立的临时 `DSH_HOME`。

## 生态与互操作

`dsh-plugin-dev` 是 PerryLink 插件工具链的统一开发入口，聚合了 [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)、[dsh-codemod](https://github.com/PerryLink/dsh-codemod)、[dsh-primer](https://github.com/PerryLink/dsh-primer) 与 [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)。完整家族目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install
pnpm test
pnpm run coverage
```

基于 [Apache-2.0](LICENSE) 许可证开源。问题反馈请提交至 [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues)。

<!-- automd:footer -->
由 [PerryLink](https://github.com/PerryLink) 维护 · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
