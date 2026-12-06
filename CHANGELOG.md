# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

版本遵循语义化版本规范：0.0.x（探索期）→ 0.x.y（验证期）→ x.y.z（正式期）

---

## [Unreleased]

- 站定位划清：官网 = 宣传站（八步 / 替你做三件事 / 已上线作品），Lite = 信息站（只有游戏结果）；组件版本与内部进度不上任何对外站，`versions.json` 与 `gen-versions.mjs` 随之删掉，只留 `scripts/copy-games.mjs`。发布 site 与 lite 的 `0.1.0-alpha.3`
- `src/site`、`src/lite` 改以游戏为主角、文字让位给图：官网三节改为「一个游戏的八步 / 正在管的游戏 / 平台分工」，Lite 改一行一个游戏的八步轨道与清点条；游戏数据收敛到 `src/data/games.json` 一份，发布 site 与 lite 的 `0.1.0-alpha.2`
- 官网域名纠正为 `game.cloud.quanttide.com`（不带 `site.` 前缀，与 product 的 `product.cloud.quanttide.com` 同惯例）；同步改 `deploy-site.yml` 的 `CDN_DOMAIN`、根 README 发布表与 `src/site/README.md`
- `src/site`：首屏落成三节图（研发到上线八步 / 平台状态 / 发布链路），加 `scripts/gen-versions.mjs` 从各组件仓内文件读版本；`src/lite`：只读看板落成（项目两卡、清点 17 项 5 组、八步状态、快照页脚）。两站均按 qtcloud-product 的 `src/site`、`src/lite` 惯例重做，test / lint / build 三关通过

### 新增

- `src/studio` alpha：上线前资产清点单（17 项 5 组，按项目存本机，每项三问缺一不许勾，红灯项证据须落到文件或链接，17/17 解锁导出 Markdown）
- `src/studio/doc/index.md`：照 TapTap 开发者后台划功能面并定下第一个 alpha——验收段清点单（按项目存、每项三问证据、20/20 满才放行、可导出交接）
- 初始化 `src/provider`：Go 标准库服务骨架（`/health` 健康检查、`LISTEN_ADDR` 配置、Dockerfile、路由测试）
- 初始化 `src/cli`：Rust 命令行客户端骨架（全局 `--server` / `--json`，`health` 探活子命令，与本地 provider 打通）
- 初始化 `src/studio`：Flutter 工作台骨架（应用壳与标题页，全平台客户端 + 壳测试），附 `deploy-studio.yml` 发布流水线（`studio/*` tag → OSS + CDN）
- 初始化 `src/site`：对外展示站骨架（Vite + React + TS，标题页与测试），附 `deploy-site.yml` 发布流水线（`site/*` tag → OSS + CDN）
- 初始化 `src/lite`：lite 只读展示站骨架（Vite + React + TS），附 `deploy-lite.yml` 发布流水线（`lite/*` tag → OSS + CDN）

- 功能规划分拆：lite 只留结果侧（项目档案、看板显示、落地第 1 步），过程侧（事实源、验收段、发布段、横切、落地 2/3 步）迁至 `src/studio/doc/index.md`
- `src/lite/docs/index.md`：功能规划——依据案例集两阶段（验收资产清点、发布 TapTap 八步）定项目档案、验收段、发布段与落地顺序
- 仓库初始化：README、CHANGELOG 与许可
