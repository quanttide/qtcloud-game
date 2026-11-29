# qtcloud-game

量潮游戏云——游戏研发与运营的管理平台。

## 目录

- `src/lite` — Lite 只读展示站（Vite + React）
- `src/site` — 对外展示站（Vite + React）
- `src/studio` — 工作台（Flutter，全平台客户端）
- `src/provider` — 服务端骨架（Go，`/health` 健康检查，数据通道按需立项）
- `src/cli` — 命令行客户端（Rust，对接 provider API）

## 发布

按 scope 打 tag 触发对应流水线，构建 → OSS 桶 → CDN：

| tag | 工作流 | 桶 / CDN |
|-----|--------|----------|
| `lite/*` | `deploy-lite.yml` | `qtcloud-game-lite` / `lite.game.cloud.quanttide.com` |
| `site/*` | `deploy-site.yml` | `qtcloud-game-site` / `site.game.cloud.quanttide.com` |
| `studio/*` | `deploy-studio.yml` | `qtcloud-game-studio` / `studio.game.cloud.quanttide.com` |

## 许可

[Apache 2.0](LICENSE)
