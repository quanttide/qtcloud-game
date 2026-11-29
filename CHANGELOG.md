# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

版本遵循语义化版本规范：0.0.x（探索期）→ 0.x.y（验证期）→ x.y.z（正式期）

---

## [Unreleased]

### 新增

- 初始化 `src/studio`：Flutter 工作台骨架（应用壳与标题页，全平台客户端 + 壳测试），附 `deploy-studio.yml` 发布流水线（`studio/*` tag → OSS + CDN）
- 初始化 `src/site`：对外展示站骨架（Vite + React + TS，标题页与测试），附 `deploy-site.yml` 发布流水线（`site/*` tag → OSS + CDN）
- 初始化 `src/lite`：lite 只读展示站骨架（Vite + React + TS），附 `deploy-lite.yml` 发布流水线（`lite/*` tag → OSS + CDN）

- `src/lite/docs/index.md`：功能规划——依据案例集两阶段（验收资产清点、发布 TapTap 八步）定项目档案、验收段、发布段与落地顺序
- 仓库初始化：README、CHANGELOG 与许可
