# Configuration / 配置说明

`dsh-plugin-dev`（命令 `dsh-dev`）是无配置文件的纯命令行工具，不向 DeepSeek Harness profile 挂载 `cordis.patch.yml`，也不读写全局配置。

## 1. 环境变量

| 变量 | 默认值 | 说明 |
|---|---|---|
| `DSH_STANDARDS_DIR` | 未设置（使用内置检查子集） | 指向本地 `dsh-standards` 仓库目录时，`dsh-dev submit` 会调用其中的 `entry-validate` 校验器 |
| `DSH_HOME` | 每次 `test` 自动创建临时目录 | `dsh-dev test` 强制在隔离的临时 `DSH_HOME` 中执行 `add` / `dump-config` / `remove`，不污染用户的真实 DSH 配置 |

## 2. 子命令与退出码

| 子命令 | 派发目标 | 说明 |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | 生成新插件骨架 |
| `dsh-dev check` | `dsh-plugin-ready` | 运行 R1–R18 静态检查 |
| `dsh-dev tools` | `dsh-plugin-tools` | 查看与诊断开发工具链 |
| `dsh-dev test` | 本仓编排 | 在临时 `DSH_HOME` 中执行安装、配置导出与卸载冒烟（支持 `--boot`） |
| `dsh-dev submit` | 本仓编排 | 执行五级发布前校验阶梯 |
| `dsh-dev upgrade` | `dsh-codemod` | 查找并调用版本升级改造工具 |

退出码约定：`0` 通过、`1` 校验或测试失败、`2` 参数或用法错误、`3` 外部依赖工具缺失。
