# qtcloud_game_studio

量潮游戏云工作台（Flutter，Web / 桌面 / 移动全平台客户端）。

## alpha

上线前资产清点单：17 项 5 组，按项目存本机（Web 即浏览器 localStorage）。每项要回答「哪来的 / 许可是什么 / 证据在哪」，缺一勾不上；音乐音效四项为红灯项，证据要落到文件或链接。17/17 全过才解锁导出，导出的 Markdown 整单交给发布段。

## 开发

```bash
flutter pub get
flutter analyze     # No issues found
flutter test        # All tests passed
flutter build web   # ✓ Built build/web
```

## 发布

推送 `studio/*` tag 触发根目录 `.github/workflows/deploy-studio.yml`：flutter build web → OSS 桶 `qtcloud-game-studio` → CDN `studio.game.cloud.quanttide.com`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
