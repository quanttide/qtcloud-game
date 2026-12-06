# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

## [0.1.0-alpha.1] - 2026-12-06

### 新增

- 只读看板落地（按 qtcloud-product lite 惯例，mobile-first、无导航、无按钮）：项目两张卡（摆摊串串火锅 / 量潮 2048）、清点 17 项 5 组进度条与红灯数、八步状态（资质仍是进行中：防沉迷接入声明待提交）、页脚标快照日期与正本出处
- 数据内嵌 `src/data/board.json`，注明快照日期与档案仓正本；测试断言页面上没有任何按钮/链接/输入框

- `src/lite/docs/index.md`：功能规划缩为结果侧——项目档案、看板显示什么、落地第 1 步；过程侧迁至 `src/studio/doc/index.md`
- 初始化：qtcloud-game-lite 只读展示站骨架（Vite + React + TS，标题页与测试）
