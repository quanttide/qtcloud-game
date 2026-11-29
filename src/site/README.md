# qtcloud-game-site

量潮游戏云的**对外展示站**（React + TypeScript + Vite）。当前为初始化骨架，内容待上架。

## 开发

```bash
npm install
npm test        # vitest
npm run lint    # eslint
npm run build   # tsc -b && vite build
```

## 结构

```
src/
├── App.tsx        # 站点首屏（占位）
├── App.test.tsx   # 标题与占位说明断言
└── index.css      # 全局样式
```

## 发布

推送 `site/*` tag 触发根目录 `.github/workflows/deploy-site.yml`：构建后上传 OSS 桶 `qtcloud-game-site` 并刷新 CDN `site.game.cloud.quanttide.com`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
