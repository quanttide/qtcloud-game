# qtcloud-game-lite

量潮游戏云的 **lite 只读看板**（按 qtcloud-product 的 `src/lite` 惯例）：打开即看、无导航、无按钮，只呈现结果——项目到哪了、清点勾了多少、八步走到第几步。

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
├── App.tsx             # 看板：项目 / 清点 / 八步 / 页脚快照
├── data/board.json     # 内嵌快照，注明正本在档案仓
└── App.test.tsx        # 三块结构与「没有任何按钮」断言
```

## 发布

推送 `lite/*` tag 触发根目录 `.github/workflows/deploy-lite.yml`：构建后上传 OSS 桶并刷新 CDN。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
