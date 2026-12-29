# dsh-plugin-dev

一條命令跑完 DeepSeek Harness 外掛從新建、自檢、工具鏈盤點、隔離冒煙到發布前檢查與升級改造的全流程。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#相容性) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · **繁體中文** · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [設定說明](docs/configuration.md) · [外掛家族](docs/family.md)

<!-- automd:compat -->
**相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · 授權 `Apache-2.0` · 最近核驗 `dsh-v0.4.0-rc.1`（2026-12-24）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計下載量：**3,459**（2026-11-02 至 2026-12-21，[官方 API 核驗](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev)；npm 官方口徑，含 CI/鏡像/爬蟲）
<!-- /automd:npm-downloads -->

![dsh-plugin-dev 真實工具結果卡片](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*真實截圖（2026-12-13，`dsh-v0.3.0-rc.1`）：DeepSeek Harness Web UI 中 `bash` 工具卡片展開展示 `node bin/dsh-dev.js check` 對 demo-plugin 骨架執行的 R1–R18 靜態檢查輸出。*


### 裝完後第一句試試

> 使用 dsh-plugin-dev 對目前工作區執行一次快速檢查並輸出結構化摘要。

## 簡介

`dsh-plugin-dev`（命令列入口 `dsh-dev`）是面向 DSH 外掛作者的輕量統一分發器：將 `new`、`check`、`tools`、`upgrade` 四個動作轉交給家族既有工具，並在本倉內建隔離 `DSH_HOME` 冒煙測試（`test`）與五級發布前檢查（`submit`）。它是普通的 Node 命令列工具，無設定檔、不常駐宿主程序，跑完即退。

> **命名消歧**：本倉庫發布在 npm 的套件名是 `dsh-plugin-dev`、CLI 命令名是 `dsh-dev`；而知識庫外掛 `dsh-primer` 內部也附帶了一個名為 `dsh-plugin-dev` 的離線 CLI（用於 `seams` / `compat` 查詢），兩者職責互補、互不衝突。

社群工具，與 DeepSeek 官方無關。唯一倉庫：[PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)（[Gitee 鏡像](https://gitee.com/perrylink/dsh-plugin-dev)）。

## 快速上手

1. 全域安裝或直接透過 `npx` 試用：

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. 新建一個外掛骨架並執行靜態檢查：

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. 執行隔離冒煙測試與發布前校驗：

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```


### 從 DSH Desktop 市場安裝

所有 PerryLink 外掛均可在 DSH Desktop 內建市場中瀏覽：**市場 → 來源 → 新增來源 → 貼上** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選取**。安裝仍須通過市場的 npm 身分校驗與你的確認。

## 核心能力

- **一站式六動作入口**：統一封裝 `new`、`check`、`tools`、`test`、`submit`、`upgrade`，全域安裝一次即可覆蓋完整開發閉環。
- **隨套件安裝核心子工具**：`dsh-plugin-start`、`dsh-plugin-ready` 與 `dsh-plugin-tools` 作為直接相依隨套件安裝，開箱即用。
- **隔離 `DSH_HOME` 冒煙測試**：`dsh-dev test` 自動建立臨時 `DSH_HOME` 並依序執行 `add`、`dump-config`、`remove`（可選 `--boot`），不汙染本機真實設定。
- **分層發布前校驗**：`dsh-dev submit` 支援按環境變數對接本機 `dsh-standards` 的 `entry-validate`，未設定時自動回退至內建校驗子集。

## 工作原理

![dsh-plugin-dev 派發樹與退出碼結構](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` 解析命令列參數後分為兩條路徑：左側四條將 `new`、`check`、`tools`、`upgrade` 直接轉交給對應子工具；右側兩條由本倉直接編排 `test`（臨時 `DSH_HOME` 六步鏈）與 `submit`（五級檢查器階梯），最終統一匯入明確的 `process.exitCode`（`0` / `1` / `2` / `3`）。

## 命令、工具與介面

| 命令 | 派發目標 | 說明 |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | 產生新 DSH 外掛骨架 |
| `dsh-dev check` | `dsh-plugin-ready` | 執行 R1–R18 靜態規範檢查 |
| `dsh-dev tools` | `dsh-plugin-tools` | 盤點與診斷本機工具鏈 |
| `dsh-dev test` | 本倉編排 | 在臨時 `DSH_HOME` 中執行安裝、匯出設定與解除安裝冒煙（支援 `--boot`） |
| `dsh-dev submit` | 本倉編排 | 執行發布前規範檢查階梯 |
| `dsh-dev upgrade` | `dsh-codemod` | 查找並呼叫跨版本升級改造工具 |

## 設定

`dsh-plugin-dev` 不使用任何設定檔，也不掛載 `cordis.patch.yml`。可透過 `DSH_STANDARDS_DIR` 等環境變數控制校驗器路徑，詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **非宿主外掛**：本套件不註冊 Cordis 服務、不常駐 DeepSeek Harness 程序，僅作為本機開發 CLI 運行。
- **設定隔離**：`dsh-dev test` 僅在臨時建立的 `DSH_HOME` 目錄中操作，不會修改使用者的預設 DSH profile。
- **按需相依外部工具**：`upgrade` 需要本機或 `npx` 可解析 `dsh-codemod`；`test` 需要本機已安裝 `dsh` 可執行檔。
- **命令名區分**：可執行名刻意定為 `dsh-dev`，與 `dsh-primer` 提供的 `dsh-plugin-dev` 命令並存不衝突。

## 相容性

| 維度 | 要求 |
|---|---|
| 目標 DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| 執行形態 | 獨立 Node ESM CLI（`bin/dsh-dev.js`） |

## 擴充與進階

- **CI 整合**：在 GitHub Actions 中直接執行 `npx dsh-plugin-dev check .` 與 `npx dsh-plugin-dev submit .`，依據退出碼（`0` 通過、`1` 檢查失敗、`2` 用法錯誤、`3` 缺失工具）做門禁判斷。
- **對接完整標準倉**：設定 `DSH_STANDARDS_DIR` 指向本機 `dsh-standards` 檢出目錄後，`dsh-dev submit` 會啟用完整 `entry-validate` 規則集。
- **程式化呼叫**：套件入口匯出 `./src/dev.js`，可在自訂發布腳本中直接匯入複用。

## FAQ

**為什麼套件名叫 `dsh-plugin-dev`，而命令叫 `dsh-dev`？**
因為 `dsh-primer` 已註冊 `dsh-plugin-dev` 命令，使用短名 `dsh-dev` 可以讓兩個套件在同一台開發機上和平共存且輸入更省力。

**需要把它加到 DSH profile 裡嗎？**
不需要。它是開發期命令列工具，透過 `npm i -g` 或 `npx` 執行即可。

**`dsh-dev test` 會改動我平時的 DSH 設定嗎？**
不會。每次執行都會新建並清理獨立的臨時 `DSH_HOME`。

## 生態與互操作

`dsh-plugin-dev` 是 PerryLink 外掛工具鏈的統一開發入口，聚合了 [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)、[dsh-codemod](https://github.com/PerryLink/dsh-codemod)、[dsh-primer](https://github.com/PerryLink/dsh-primer) 與 [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)。完整家族目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```sh
pnpm install
pnpm test
pnpm run coverage
```

基於 [Apache-2.0](LICENSE) 授權開源。問題回饋請提交至 [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues)。

<!-- automd:footer -->
由 [PerryLink](https://github.com/PerryLink) 維護 · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
