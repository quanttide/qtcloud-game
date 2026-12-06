# CHANGELOG
所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

## [0.1.0-alpha.1] - 2026-12-06

### 新增

- 官网三节图落地（按 qtcloud-product 官网惯例）：研发到上线八步（`Flow`）、平台状态五组件 × 四阶段（`StatusBoard`）、发布链路五站与两个尚无站点的客户端（`Release`）；宽屏与窄屏各一版 SVG，`role="img"` 带整句说明
- `scripts/gen-versions.mjs`：从各组件仓内文件读版本（site/lite/studio/cli），阶段是人的判断写在 `STAGE_NOTE`，输出 `site/src/data/versions.json`，`predev`/`prebuild`/`pretest` 自动跑
- `public/favicon.svg`

### 变更

- 首屏从占位标题改为「量潮游戏云 + 三节图」；调色与排版对齐 qtcloud-product 官网

### 新增（初始化）

- 初始化 `src/site`：对外展示站骨架（Vite + React + TS，标题页与测试）
