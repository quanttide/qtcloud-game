# qtcloud-game 工作台功能规划

依据当前案例集规划平台功能。案例集只有验收、发布两阶段，本规划只覆盖这两段；研发、运营段没有案例支撑，等案例进来再补，不预设。

工作台管完整过程：勾选、上传、写入、门禁、操作记录——凡是要改状态的动作都在这里。只读看板展示哪些结果，在 `src/lite/docs/index.md`。

## 事实源

平台只存状态与产物，规格、文案、流程的正本在三处，平台内不复制：

| 内容 | 正本 |
|------|------|
| 通用规则（通道、物料规格、审核雷区、CLI 要点） | 量潮游戏研发图书馆 `data/library/taptap/` |
| 每项目取值（文案、素材做法、资质、包体配置） | 量潮游戏研发档案 `data/profile/{project}/taptap.md` |
| 阶段流程与卡点 | 量潮游戏研发案例 `docs/gallery/` |

## 验收段

案例 `docs/gallery/accept/asset-checklist.html` 是单机 HTML，勾选存 localStorage，换浏览器即丢，也没法交。产品化即把它变成按项目存的状态：

1. **清点单结构化**：17 项按 5 组（代码与依赖 3 / 美术素材 4 / 字体 3 / 音乐音效 4 / 图标与商店物料 3）存成数据，模板来自案例页 `asset-checklist.html`；案例页第六节「证据存档」是留档规则，不是条目，不进数据。
2. **项目现状按项目填**：案例页里「本项目已核对 ✓」「唯一待办：两个 BGM」是写死的 qtgame-tycoon 结论，换个项目就是错的，这层挪到项目侧。
3. **证据存档**：每项回答三问——哪来的、许可是什么、证据在哪（`assets-clearance/` 的截图与 NOTES.md）。红灯项（如来源不明的 BGM）不挂证据不许勾。
4. **放行门禁**：「全部勾完才能提审」从页面文案变成产品约束，17/17 未满则提审入口锁死。

## 发布段

案例 `docs/gallery/publish/taptap.md` 的八步现在靠人照文档敲 CLI，产品化即变成有状态、有门禁的流程：

1. **八步操作**：认证 → 创建游戏 → 包体 → 商店资料 → 分发状态 → 资质 → 预检提审 → 发布后。每步做动作、读回真实状态，不是自填的；状态展示在 lite 看板。
2. **包体流水线**：build → zip 结构校验（根下唯一游戏文件夹、`index.html` 在第一层）→ `upload --dry-run` 看 `archive_preflight.violations` 为空才上传 → **单独一步显示「已绑主包位」**（上传 ≠ 绑定，漏绑提审时包体是空的）。
3. **商店资料写入**：read-before-write 落成界面流程——`app get-module` 取 `current_value` 当 expected → 预演 → 提交；图片值 `{url, info}` 五项校验、首页推荐语 25 字计数在输入框上直接拦。
4. **资质跟踪**：五项判断事实、AI 接入声明、适龄分级、隐私三步（网页保存声明 → 包体扫描报告 → 提交独立审核）、前置备案倒排（全程约 20 个工作日，以 `app precheck-review` 列不列为 blocker 为准，不提前派活也别抱侥幸）。
5. **预检门禁**：blockers 非空即红，零 blocker 才解锁提交；提交后轮询 `app list-versions` / `get_app_status` 回写状态（0 未发布 / 1 审核中 / 2 审核失败 / 3 已上线）。
6. **更新发版**：版本号取当天日期、自动避开已上线与在审版本、新包 ready 后换绑主包位。

## 横切

- **引用不复制**：步骤与规格分别链回 `data/library`、`data/profile`、`docs/gallery`，平台里的副本会过时。
- **每步留操作记录**：谁在哪一步做了什么、预演结果如何，可回放——`categories/quanttide-platform` 叙事蓝图要的逐步确认即落在这里。

## 照 TapTap 后台划功能面

`taptap-cli` 的服务清单就是 TapTap 开发者后台的面（2026-12-05 核对）。逐面定去留：

| 后台面 | 它做什么 | studio 处置 |
|--------|----------|-------------|
| 资料模块（`app get-module` / `save-changes`，八个模块：`basic-info` `assets-upload` `profile-promotion` `platform-status` `release-settings` `package` `developer-info` `other-settings`） | 商店资料读写，读回 `current_value` 当 expected | 取，落发布段「商店资料写入」 |
| 版本与包体（`list-versions` `create-draft` `reset-draft` / `list-packages` `select-package` / `upload-h5-package`） | 草稿、包体上传、绑主包位 | 取，落发布段「八步与包体流水线」 |
| 审核与发版（`precheck-review` `prepare-review-snapshot` `submit-review` `withdraw-review` / `publish-scheduled-release` `reschedule-release`） | 预检、提审、定时上线 | 取，落发布段「预检门禁」「更新发版」 |
| 素材库（`upload` `upload-video` `asset-library` `assets:search`） | 截图、录屏、图标的收录与复用 | 取，落发布段的商店物料一步 |
| 资质（`qualification:analyze`） | 五项判断事实、AI 接入声明、适龄分级、隐私三步 | 取，落发布段「资质跟踪」 |
| 数据（`stats:get` `dashboard-stats` `overview`） | 下载、留存、收入曲线、账号总览 | 不取：只读结果归 lite 看板，studio 不做分析 |
| 社区与运营（`community-management` `official-message-push` `leaderboard` `player-feedback` `whats-new`） | 论坛、推送、榜单、玩家反馈、更新公告 | 不取：没有案例支撑，等案例进来再补 |
| 成员与权限（`member` `developer`） | 账号、角色、可见范围 | 不取：单人开发，没这个问题 |
| 自测与先行服（`test-plan` `test-qr-code` `mini-app-debug` / `ahead-server`） | 真机自测、体验二维码、先行服 | 暂不取：眼下靠无头浏览器截图看结果 |
| 创意工坊升级（`get-level-upgrade` `submit-level-upgrade` 与隐私三步） | Tap 制造关卡升级为正式游戏 | 暂不取：H5 小游戏不走这条路 |

## 第一个 alpha

判断：**alpha 只做验收段的清点单——一个项目一张单，能勾、能挂证据、能导出交接。**

两条理由：

- 它不碰 CLI 登录和平台状态，纯本地数据，能把 studio 的三件事一次验完：应用壳、按项目存的状态、放行门禁。
- 眼下真正疼的地方就在这：清点勾选存在 `asset-checklist.html` 的 localStorage 里，换浏览器丢、交不出去，也证明不了某项是谁核的。

边界（alpha 不做）：不接 `taptap-cli`（发布段整段推迟）、不做多项目切换（先只 qtgame-tycoon）、不做证据文件上传（先填路径与三问文本）。

验收三条，当场可验：

1. 17 项按 5 组列出，勾完关浏览器重开仍在（按项目存）。
2. 每项三问「哪来的 / 许可是什么 / 证据在哪」缺一不许勾；红灯项（来源不明）无证据不许勾。
3. 17/17 未满时提审入口锁死并写明差几项；满了能一键导出整单（Markdown）交给下一段。

## 落地顺序

1. **lite 只读看板**（已列入 `src/lite/docs/index.md`）：项目档案 + 清点进度 + 八步状态，数据先由文件内嵌。
2. **交互层**：勾选、证据上传、门禁。验收段先做——纯本地状态，不依赖 CLI 登录。
3. **执行层**：接 `taptap-cli` 做状态读写与预检，结构参照 qtcloud-data 的 `src/{provider,cli,studio}`。
