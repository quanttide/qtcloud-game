# CHANGELOG
所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

## [0.1.0-alpha.3] - 2026-12-06

- 拆清定位：官网是宣传站，只讲「一个游戏的八步」「平台替你做的三件事」「已经上线」，不再摆组件版本、实现进度与清点数字
- 三个工具各配一件：档案 → 服务端 · 命令行，清点 → 工作台，状态 → Lite；标题下加一句定位
- 删掉 `Games`（八步轨道 + 清点圈）与 `Split`（五块 × 四段进度），它们属内部信息

## [0.1.0-alpha.2] - 2026-12-06

- 主角改成游戏：第二节从五组件换成「正在管的游戏」——一个游戏一行，八步轨道标出走到第几步，清点用圈收尾；第二节上方保留一次八步表头
- 第三节从「发布链路五站」换成「平台分工」：五块 × 设计/实现/验收/上线，组件只说明谁干活，不再占主角位
- 文字让位给图：状态卡里的说明句、表格里的职责句全删，改由 SVG 形状与 aria-label 承担；窄屏各自有紧凑版
- 游戏数据收敛到 `src/data/games.json` 一份正本，`scripts/gen-versions.mjs` 拷成 site / lite 两份

## [0.1.0-alpha.1] - 2026-12-06

### 新增

- 官网三节图落地（按 qtcloud-product 官网惯例）：研发到上线八步（`Flow`）、平台状态五组件 × 四阶段（`StatusBoard`）、发布链路五站与两个尚无站点的客户端（`Release`）；宽屏与窄屏各一版 SVG，`role="img"` 带整句说明
- `scripts/gen-versions.mjs`：从各组件仓内文件读版本（site/lite/studio/cli），阶段是人的判断写在 `STAGE_NOTE`，输出 `site/src/data/versions.json`，`predev`/`prebuild`/`pretest` 自动跑
- `public/favicon.svg`

### 变更

- 首屏从占位标题改为「量潮游戏云 + 三节图」；调色与排版对齐 qtcloud-product 官网

### 新增（初始化）

- 初始化 `src/site`：对外展示站骨架（Vite + React + TS，标题页与测试）
