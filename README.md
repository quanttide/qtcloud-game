# qtcloud-game

量潮游戏云——游戏研发与运营的管理平台。

## 目录

- `src/lite` — Lite 只读展示站（Vite + React）

## 发布

推送 `lite/*` tag 触发 `.github/workflows/deploy-lite.yml`：构建 → OSS 桶 `qtcloud-game-lite` → CDN `lite.game.cloud.quanttide.com`。

## 许可

[Apache 2.0](LICENSE)
