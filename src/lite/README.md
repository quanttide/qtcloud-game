# qtcloud-game-lite

量潮游戏云的 **lite 只读看板**（按 qtcloud-product 的 `src/lite` 惯例）：打开即看、无导航、无按钮，信息站：一个游戏占一行，只有结果——八步轨道、清点进度、版本与渠道。组件版本与内部进度不上站。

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
├── App.tsx             # 看板：每个游戏一行（八步轨道 + 清点条）
├── data/games.json     # 生成物，正本是 ../data/games.json
└── App.test.tsx        # 两个游戏、轨道与清点、读屏整句、无按钮
```

## 发布

推送 `lite/*` tag 触发根目录 `.github/workflows/deploy-lite.yml`：构建后上传 OSS 桶并刷新 CDN。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
