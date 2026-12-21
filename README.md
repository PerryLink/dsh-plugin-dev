<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-dev 真实工具结果卡片（DeepSeek Harness Web UI）：展开的 bash 调用，显示 node bin/dsh-dev.js check 的真实输出——R1–R18 逐条 PASS/WARN 的静态检查结果（16 pass / 1 warn / 0 fail）">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：DeepSeek Harness Web UI 中 <code>bash</code> 工具结果卡片的真实渲染——命令 <code>node bin/dsh-dev.js check /tmp/cli-card-demo</code> 在本仓目录里真实执行，卡片显示它的真实输出（R1–R18 逐条 PASS/WARN 的静态检查结果（16 pass / 1 warn / 0 fail））；检查对象是用 <code>dsh-dev new</code> 生成的 demo-plugin 骨架。会话由这次真实输出构建成 v4 fixture，经宿主校验后在隔离 <code>DSH_HOME</code> 中渲染，并由 Playwright 截取；命令、选择器、断言与 sha256 记录在仓库根目录的 <code>capture.json</code>。原来的生成式 hero 仍是示意素材，保留在 <code>docs/assets/</code> 供旧链接使用。</sub>

# dsh-plugin-dev

当前版本 `0.3.12`。

**一条命令跑完 DSH 插件从新建、自检、冒烟到发布前检查的全流程。**

面向 DeepSeek Harness 插件作者的薄分发器：六个动作指向家族里已经做好的工具，装完只多一个 `dsh-dev` 可执行文件，没有配置文件，不常驻，跑完即退。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

[安装](#三步上手) · [配置](#配置) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#三步上手)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-dev?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

```sh
npm i -g dsh-plugin-dev    # 提供 dsh-dev 命令
npx dsh-plugin-dev --help  # 或者免安装直接试用
```

</div>

<sub>社区工具，与 DeepSeek 官方无关。唯一仓库：<https://github.com/PerryLink/dsh-plugin-dev>（Gitee 为镜像）。</sub>

## 它是什么

`dsh-dev` 是 DSH 插件开发流程的统一入口：新建、自检、工具链、隔离冒烟、发布前检查、升级改造，六个动作共用一条命令。它自己几乎不实现这些能力——`new` 转交 `dsh-plugin-start`，`check` 转交 `dsh-plugin-ready`，`tools` 转交 `dsh-plugin-tools`，`upgrade` 只负责找到并调用 `dsh-codemod`；真正由本仓编排的是 `test` 与 `submit`。三个子工具作为普通 npm 依赖随包安装，所以全局装一次就有全部六个动作。

包名叫 `dsh-plugin-dev`、命令叫 `dsh-dev`，这是刻意的：`dsh-primer` 已经占用了一个 `dsh-plugin-dev` 可执行文件，换个短名才能并存。也正因为它不是 DSH 插件——不挂载 profile、不需要 `cordis.patch.yml`、不在宿主进程里常驻——它只是一条普通的 Node 命令行工具，跑完就退出。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-light.svg" width="100%" alt="dsh-plugin-dev 派发树：argv 入口分成两棵不等深的子树——左边四条转交（new / check / tools / upgrade），右边是本仓编排（test 的六步临时 DSH_HOME 链、submit 的五级检查器阶梯），最后汇入 process.exitCode 的 0 / 1 / 2 / 3">
</picture>

## 三步上手

![dsh-plugin-dev 终端输出示意渲染](https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-demo.gif)

*示意动图（Illustrative mockup，2026-11-21 由真实命令输出渲染；不是真实截图）。*

1. **安装**（Node `>=24.9.0`）：

   ```sh
   npm i -g dsh-plugin-dev      # 全局安装，之后直接用 dsh-dev
   npx dsh-plugin-dev --version # 或者不安装，直接跑
   ```

   没有构建步骤，也不需要挑 profile——它不注册任何宿主扩展。

2. **新建并自检**：

   ```sh
   dsh-dev new my-plugin --dir ./my-plugin
   cd my-plugin
   dsh-dev check . --strict
   ```

   `new` 是 `dsh-plugin-start` 的别名，加 `--client` 会生成带浏览器半的骨架；`check` 是 `dsh-plugin-ready` 的别名，`--strict` 把 warning 也当失败。

3. **在隔离环境里冒烟**：

   ```sh
   dsh-dev test . --boot
   ```

   ```text
   dsh-dev test: pass
   target: /path/to/my-plugin
     PASS dsh plugin --profile test add /path/to/my-plugin
     PASS dsh --profile test --dump-config
     PASS dsh --profile test --no-open --port 0
     PASS dsh plugin --profile test remove my-plugin
   not claimed: full UI/boot, C3 certification, security audit
   ```

   `test` 把 `DSH_HOME` 指向系统临时目录，依次完成安装、导出配置、卸载，最后删掉整个临时目录；`--boot` 只多抓一次启动 URL，抓不到就记 `blocked`，并不等于插件坏了。

   *Observed from `src/dev.js:41-59`; `src/host-test.js:28-118`*

**卸载**：`npm uninstall -g dsh-plugin-dev`。

## 核心能力

六个动作，一个入口。`dsh-dev` 只做参数归一与转交，真正的检查逻辑在各自包里；`--help` 与 `--version` 内置，未知命令返回 1 并打印用法。

- **`new` — 起一个新插件。** 转交 `dsh-plugin-start`：`--dir` 指定生成位置，`--client` 生成带浏览器半的骨架。
- **`check` — 提交前自检。** 转交 `dsh-plugin-ready`：`--json` 输出机读结果，`--strict` 把 warning 升级为失败。
- **`tools` — 工具链管理。** 转交 `dsh-plugin-tools`，支持 `list`、`doctor`、`install`、`update` 四个子命令；它只打印 `npm install -g` 命令，不替你安装。
- **`test` — 隔离环境冒烟。** 在临时 `DSH_HOME` 里跑安装、导出配置、卸载三步；`--boot` 额外起一次 `--port 0` 并抓 URL。退出码 `0` 通过、`2` 失败、`3` 受阻。
- **`submit` — 发布前检查。** 优先使用 `dsh-plugin-spec`（旧名 `dsh-standards` 也认）的 `entry-validate` checkout，找不到就用随包内置的同一份检查器，再退到兼容子集。C3 只做 FLOW 判定：没有宿主证据就是 `not-applicable`，不产出评分、排名或认证。
- **`upgrade` — 升级改造。** 探测 `dsh-codemod`：装了就直接转交，没装就打印安装命令并返回 3。

```text
dsh-dev new     ──▶ dsh-plugin-start
dsh-dev check   ──▶ dsh-plugin-ready
dsh-dev tools   ──▶ dsh-plugin-tools
dsh-dev test    ──▶ temp DSH_HOME · add → dump-config → remove
dsh-dev submit  ──▶ entry-validate · compat subset
dsh-dev upgrade ──▶ dsh-codemod
```

### 命令一览

| 命令 | 别名 | 关键参数 | 交给谁 |
|---|---|---|---|
| `dsh-dev new` | `start` | `--dir` `--client` | `dsh-plugin-start` |
| `dsh-dev check` | `ready` | `--json` `--strict` | `dsh-plugin-ready` |
| `dsh-dev tools` | — | `list` `doctor` `install` `update` | `dsh-plugin-tools` |
| `dsh-dev test` | — | `--json` `--boot` | 本仓：临时 `DSH_HOME` |
| `dsh-dev submit` | — | `--standards` `--meta` `--host-evidence` `--host-version` `--json` | `entry-validate` 或内置检查器 |
| `dsh-dev upgrade` | — | — | `dsh-codemod` |

## 配置

`dsh-dev` 没有配置文件，也没有需要写入的全局状态：所有开关都是命令行参数，大多原样透传给下游工具。唯一会读取的环境变量是 `DSH_STANDARDS_DIR`——`submit` 自动寻找检查器 checkout 时会先看它。

最常用的参数：

| 参数 | 适用命令 | 含义 |
|---|---|---|
| `--help` / `-h` | 全部 | 打印完整用法；不带任何参数等价于此 |
| `--version` / `-v` | 全部 | 打印版本号 |
| `--dir <dir>` | `new` | 生成目录，默认按插件名 |
| `--json` | `check` `test` `submit` | 输出机读 JSON |
| `--strict` | `check` | warning 也按失败计（透传） |
| `--boot` | `test` | 额外探测一次宿主启动 URL |
| `--meta <file>` | `submit` | 仓库元数据：`repo`、`topics`、`archived` |

<details>
<summary>完整参数表（11 个）</summary>

| 参数 | 适用命令 | 默认 | 含义 |
|---|---|---|---|
| `--help` / `-h` | 全部 | — | 打印用法并退出 0 |
| `--version` / `-v` | 全部 | — | 打印版本号并退出 0 |
| `--dir <dir>` | `new` | 按插件名 | 生成目录 |
| `--client` | `new` | 关 | 生成带浏览器半的骨架（透传） |
| `--json` | `check` `test` `submit` | 关 | 机读 JSON 输出 |
| `--strict` | `check` | 关 | warning 视为失败（透传） |
| `--boot` | `test` | 关 | 额外跑 `dsh --profile test --no-open --port 0` 并抓 URL |
| `--standards <checkout>` | `submit` | 自动探测 | 指定 `dsh-plugin-spec` 或 `dsh-standards` checkout |
| `--meta <file>` | `submit` | 无 | 仓库元数据（`repo` / `topics` / `archived`） |
| `--host-evidence <file>` | `submit` | 无 | 宿主证据；`dsh-evidence/1` 会自动转换 |
| `--host-version <ver>` | `submit` | 无 | 透传给 C4 的宿主版本 |

</details>

### 退出码

| 退出码 | 含义 | 出现在 |
|---|---|---|
| `0` | 通过，或正常结束 | 全部命令 |
| `1` | 未知命令或参数错误 | `dsh-dev`、`upgrade` 转交失败 |
| `2` | 检查失败 | `test`、`submit` |
| `3` | 受阻或未完成 | `test`（环境缺失）、`submit`（incomplete）、`upgrade`（缺 `dsh-codemod`） |

## FAQ

<details>
<summary>它和三个子工具是什么关系？</summary>

薄分发器与实现包的关系。`dsh-plugin-start`、`dsh-plugin-ready`、`dsh-plugin-tools` 是 `dsh-plugin-dev` 的普通 npm 依赖，装一次就随包到位，不需要再单独安装；`dsh-dev` 只负责把参数转交给它们的入口。想绕过入口直接调用子工具也可以，只是每条都要单独记命令。

</details>

<details>
<summary>`test` 会碰我机器上真实的 ~/.dsh 吗？</summary>

不会。`test` 用 `mkdtemp` 建一个临时目录作为 `DSH_HOME`，所有安装、导出配置、卸载都在里面完成；如果解析出的路径和真实的 `~/.dsh` 相同，它会直接拒绝执行；收尾放在 `finally` 里，临时目录一定删除。

</details>

<details>
<summary>`blocked` 和 `fail` 有什么区别？</summary>

`blocked` 表示环境不满足前置条件——目标目录没有 `package.json`，或者 `PATH` 上找不到 `dsh` / `pnpm`——它不是通过，退出码为 `3`；`fail` 表示命令真的执行失败了，退出码为 `2`。两者都不算绿。

</details>

<details>
<summary>`submit` 会给我的插件打分或认证吗？</summary>

不会。`submit` 只做发布前的一致性检查：优先跑 `entry-validate`，没有 checkout 就跑内置检查器或兼容子集；输出里明确写着 `not a certification`。C3 是 FLOW-only 判定，没有宿主证据时记 `not-applicable`，不会被当成失败。没有分数、排名或官方背书。

</details>

<details>
<summary>必须装 DSH 才能用吗？</summary>

静态类命令不需要：`new`、`check`、`tools`、`submit`、`upgrade` 都只在本机跑，不启动宿主。只有 `test` 要调用 `PATH` 上的 `dsh` 和 `pnpm`（`--boot` 还要真正拉起一次 `dsh`），缺了就是 `blocked`。工具本身只要求 Node `>=24.9.0`。

</details>

## 已知限制

- **只做转交，不做实现。** 脚手架、静态检查、工具链逻辑都在各自包里，行为随子工具版本变化（当前锁定 `dsh-plugin-start@0.2.1`、`dsh-plugin-ready@0.2.2`、`dsh-plugin-tools@0.2.2`）。
- **`test` 不是完整的 UI/启动测试。** 它只验证安装、导出配置、卸载这条链路；`--boot` 也只抓一次启动 URL，抓不到就记 `blocked`。输出里明确写了 `not claimed: full UI/boot`。
- **`submit` 不认证。** 没有 standards checkout 时使用内置检查器或兼容子集，结论最多到 `pass-with-warnings`；C3 没有宿主证据就是 `not-applicable`；不产出评分、排名或认证。
- **`upgrade` 不内置 codemod。** 它只探测并调用 `dsh-codemod`，缺命令时返回 3 并打印安装方式。
- **依赖外部命令。** `dsh`、`pnpm`、`dsh-codemod` 都必须在 `PATH` 上；Windows 用 `where` 探测，其他平台用 `which`。
- **Node 版本是硬门槛。** `>=24.9.0`，低于此版本装不上也跑不起来。

## 开发

```sh
npm install
npm test                          # node --test，10 个用例
node bin/dsh-dev.js --help        # 直接跑源码
npm pack                          # 打包发布物
```

目录布局：

| 路径 | 作用 |
|---|---|
| `bin/dsh-dev.js` | 可执行入口，只负责调用 `main` 并设置退出码 |
| `src/dev.js` | 命令分发、用法文本、`test`/`submit` 的参数解析 |
| `src/host-test.js` | `test` 的隔离冒烟实现 |
| `src/submit.js` | `submit` 的检查器探测与兼容子集 |
| `src/evidence.js` | `dsh-evidence/1` 证据生成与转换 |
| `src/vendor/` | 随包内置的 `entry-validate` 检查器 |
| `test/` | `node --test` 用例 |
| `scripts/gen-readme-assets.py` | 生成 hero 双版 webp 与结构图 SVG（Pillow + CJK 字体探测） |

配图由脚本程序化生成，可重复执行：

```sh
python scripts/gen-readme-assets.py   # 写出 hero-{zh,en}-{light,dark}.webp 与 flow-v5-{light,dark}.svg
```

## 兼容性

- DeepSeek Harness：`dsh-v0.3.0-rc.4`（2026-12-18 验证）
- Node 与运行时要求：见 `package.json#engines`


## 家族与致谢

本项目是 [PerryLink](https://github.com/PerryLink) 维护的 DSH 插件开发工具链成员（全部 Apache-2.0）：`dsh-plugin-start` 负责脚手架，`dsh-plugin-ready` 负责提交前自检，`dsh-plugin-tools` 负责工具链，`dsh-dev` 把它们收成一个入口。如果它帮你少敲了几条命令，**给个 star**——不解锁任何功能，但会让下一个插件作者更容易找到它。

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE)（Apache License 2.0）© 2026 dsh-plugin-dev contributors

<p align="center"><sub>Apache-2.0 · 社区工具，与 DeepSeek 无关。</sub></p>
