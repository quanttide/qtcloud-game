# qtcloud-game-lite

量潮游戏云的 **lite 只读展示站**（按 qtclass `src/lite` 惯例）：打开即看，无层级导航。当前为初始化骨架，内容待上架。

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

推送 `lite/*` tag 触发根目录 `.github/workflows/deploy-lite.yml`：构建后上传 OSS 桶并刷新 CDN。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
