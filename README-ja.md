# dsh-plugin-dev

DeepSeek Harness プラグインの新規作成・静的チェック・ツールチェーン診断・隔離スモークテスト・提出前検査・アップグレード改造までを 1 コマンドで貫通します。

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#互換性) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · **日本語** · [हिन्दी](README-hi.md) · [設定ガイド](docs/configuration.md) · [プラグインファミリー](docs/family.md)

<!-- automd:compat -->
**互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · ライセンス `Apache-2.0` · 最終検証 `dsh-v0.4.0-rc.1`（2026-12-24）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計ダウンロード数：**3,459**（2026-11-02〜2026-12-21、[公式 API 検証](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev)；CI・ミラー・クローラを含む npm 公式集計）
<!-- /automd:npm-downloads -->

![dsh-plugin-dev 実ツール結果カード](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*実スクリーンショット（2026-12-13、`dsh-v0.3.0-rc.1`）：DeepSeek Harness Web UI の `bash` ツールカードで `node bin/dsh-dev.js check` による demo-plugin 雛形への R1〜R18 静的チェック結果を表示。*


### 導入後にまず試す一言

> dsh-plugin-dev を使って現在のワークスペースを簡易チェックし、構造化サマリーを出力して。

## 概要

`dsh-plugin-dev`（CLI コマンド `dsh-dev`）は DSH プラグイン作者向けの軽量な統一ディスパッチャです。`new`・`check`・`tools`・`upgrade` の 4 操作を既存の兄弟ツールへ委譲しつつ、隔離 `DSH_HOME` スモークテスト（`test`）と 5 段階の提出前チェック（`submit`）を内蔵しています。設定ファイル不要・常駐なしの純粋な Node CLI です。

> **名称の区別**：本リポジトリの npm パッケージ名は `dsh-plugin-dev`、CLI コマンド名は `dsh-dev` です。一方、ナレッジベースプラグイン `dsh-primer` にも `dsh-plugin-dev` というオフライン CLI（`seams` / `compat` 照会用）が同梱されていますが、役割は補完的であり競合しません。

コミュニティ製ツールであり、DeepSeek 公式とは無関係です。公式リポジトリ：[PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)（[Gitee ミラー](https://gitee.com/perrylink/dsh-plugin-dev)）。

## クイックスタート

1. グローバル導入、または `npx` で直接試す：

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. プラグイン雛形を作成し、静的チェックを実行する：

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. 隔離スモークテストと提出前検証を実行する：

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```


### DSH Desktop マーケットプレイスから導入

すべての PerryLink プラグインは DSH Desktop 内蔵マーケットプレイスから閲覧できます：**マーケット → ソース → ソースを追加 → 貼り付け** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選択**。インストール時は引き続きマーケットの npm 本人確認とユーザー承認が必要です。

## 主な機能

- **6 操作を 1 入口に集約**：`new`・`check`・`tools`・`test`・`submit`・`upgrade` を 1 回のグローバル導入で完結。
- **主要サブツールを同梱**：`dsh-plugin-start`・`dsh-plugin-ready`・`dsh-plugin-tools` を直接依存として同梱し、導入後すぐ利用可能。
- **隔離 `DSH_HOME` スモークテスト**：`dsh-dev test` が一時 `DSH_HOME` を自動生成し、`add` → `dump-config` → `remove`（任意で `--boot`）を実行。ローカル実設定を汚しません。
- **多段階の提出前検証**：`dsh-dev submit` は環境変数経由でローカル `dsh-standards` の `entry-validate` と連携でき、未設定時は内蔵サブセットへ自動フォールバックします。

## 動作の仕組み

![dsh-plugin-dev のディスパッチ構成と終了コード図](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` は引数を解析して 2 系統へ分岐します。左側の 4 操作（`new`・`check`・`tools`・`upgrade`）は各兄弟ツールへ委譲し、右側の `test`（一時 `DSH_HOME` 6 ステップ）と `submit`（5 段階チェック）は本リポジトリで直接実行し、明確な `process.exitCode`（`0` / `1` / `2` / `3`）へ集約します。

## コマンド・ツール・インターフェース

| コマンド | 委譲先 | 説明 |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | 新規 DSH プラグイン雛形を生成 |
| `dsh-dev check` | `dsh-plugin-ready` | R1〜R18 静的規約チェックを実行 |
| `dsh-dev tools` | `dsh-plugin-tools` | ローカルツールチェーンの棚卸しと診断 |
| `dsh-dev test` | 本リポジトリ実行 | 一時 `DSH_HOME` で導入・設定出力・削除のスモークテストを実行（`--boot` 対応） |
| `dsh-dev submit` | 本リポジトリ実行 | 提出前の多段階規約チェックを実行 |
| `dsh-dev upgrade` | `dsh-codemod` | バージョン横断アップグレードツールを探索・実行 |

## 設定

`dsh-plugin-dev` は設定ファイルを使用せず、`cordis.patch.yml` もマウントしません。`DSH_STANDARDS_DIR` などの環境変数で検証器パスを指定できます（詳細は [docs/configuration.md](docs/configuration.md)）。

## セキュリティ境界・権限・既知の制限

- **ホストプラグインではない**：Cordis サービスを登録せず、DeepSeek Harness プロセスにも常駐しない純粋なローカル開発 CLI です。
- **設定の完全隔離**：`dsh-dev test` は一時作成された `DSH_HOME` 内のみで動作し、通常の DSH プロファイルを変更しません。
- **外部ツールへのオンデマンド依存**：`upgrade` にはローカルまたは `npx` で解決可能な `dsh-codemod`、`test` にはローカル導入済みの `dsh` 実行ファイルが必要です。
- **コマンド名の分離**：`dsh-primer` の `dsh-plugin-dev` と競合せず共存できるよう、意図的に `dsh-dev` を採用しています。

## 互換性

| 項目 | 要件 |
|---|---|
| 対象 DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| 実行形態 | 独立 Node ESM CLI（`bin/dsh-dev.js`） |

## 応用と発展

- **CI 連携**：GitHub Actions で `npx dsh-plugin-dev check .` と `npx dsh-plugin-dev submit .` を実行し、終了コード（`0` 合格、`1` 検査失敗、`2` 引数誤り、`3` ツール欠落）でゲート判定できます。
- **完全な標準リポジトリとの接続**：`DSH_STANDARDS_DIR` にローカルの `dsh-standards` を指定すると、`dsh-dev submit` が完全な `entry-validate` ルールセットを使用します。
- **プログラムからの利用**：`./src/dev.js` をエクスポートしており、独自リリーススクリプトから再利用できます。

## FAQ

**なぜパッケージ名が `dsh-plugin-dev` なのにコマンド名が `dsh-dev` なのですか？**
`dsh-primer` が既に `dsh-plugin-dev` コマンドを登録しているため、同一開発機で競合なく共存でき、入力も短い `dsh-dev` を採用しています。

**DSH プロファイルに追加する必要がありますか？**
不要です。開発時 CLI のため `npm i -g` または `npx` で実行してください。

**`dsh-dev test` は普段の DSH 設定を書き換えますか？**
いいえ。実行ごとに独立した一時 `DSH_HOME` を作成し、終了後に削除します。

## エコシステムと相互運用

`dsh-plugin-dev` は PerryLink プラグインツールチェーンの統一入口として、[dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)・[dsh-codemod](https://github.com/PerryLink/dsh-codemod)・[dsh-primer](https://github.com/PerryLink/dsh-primer)・[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold) を束ねます。全一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm install
pnpm test
pnpm run coverage
```

[Apache-2.0](LICENSE) ライセンスで公開されています。不具合報告は [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues) まで。

<!-- automd:footer -->
メンテナー：[PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
