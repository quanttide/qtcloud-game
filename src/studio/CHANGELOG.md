# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [Unreleased]

### 新增

- alpha 上线前资产清点单：`lib/checklist_data.dart`（17 项 5 组，模板取自案例页 `asset-checklist.html`）、`lib/checklist_store.dart`（按项目存本机、三问门禁、导出 Markdown）、`lib/main.dart`（清点页与放行门闸），`shared_preferences` 落盘；`web/` 标题与 PWA 名称改为「量潮游戏云 · 工作台」
- `src/studio/doc/index.md` 增「照 TapTap 后台划功能面」与「第一个 alpha」：按 `taptap-cli` 服务清单逐面定去留（取资料模块、版本与包体、审核发版、素材库、资质五面；不取数据、社区运营、成员权限；暂不取自测与创意工坊升级），并定下第一个 alpha——验收段清点单（按项目存、每项三问证据、20/20 满才放行、可导出交接）
- `src/studio/doc/index.md`：功能规划（过程侧）——事实源、验收段、发布段、横切与落地顺序，自 `src/lite/docs/index.md` 分拆迁入
- 初始化 `src/studio`：Flutter 工作台骨架（应用壳与标题页，全平台客户端 + 壳测试）
