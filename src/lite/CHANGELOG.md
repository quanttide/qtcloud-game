# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

## [0.1.0-alpha.2] - 2026-12-06

- 看板改成一行一个游戏：名称与状态、渠道与版本、八步轨道、清点进度条；不上平台的游戏整条轨道虚着
- 文字让位给图：备注句删掉，读屏用整句 aria-label 交代；清点数字挪到进度条右端

## [0.1.0-alpha.1] - 2026-12-06

### 新增

- 只读看板落地（按 qtcloud-product lite 惯例，mobile-first、无导航、无按钮）：项目两张卡（摆摊串串火锅 / 量潮 2048）、清点 17 项 5 组进度条与红灯数、八步状态（资质仍是进行中：防沉迷接入声明待提交）、页脚标快照日期与正本出处
- 数据内嵌 `src/data/board.json`，注明快照日期与档案仓正本；测试断言页面上没有任何按钮/链接/输入框

- `src/lite/docs/index.md`：功能规划缩为结果侧——项目档案、看板显示什么、落地第 1 步；过程侧迁至 `src/studio/doc/index.md`
- 初始化：qtcloud-game-lite 只读展示站骨架（Vite + React + TS，标题页与测试）
