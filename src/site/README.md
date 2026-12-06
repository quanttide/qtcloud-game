# qtcloud-game-site

量潮游戏云的**对外展示站**（React + TypeScript + Vite），脚手架对齐 qtcloud-product 的 `src/site`：首屏一句话加三节图——研发到上线八步、平台状态、发布链路。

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
├── App.tsx               # 首屏：三节，窄屏换紧凑版
├── Flow.tsx              # 研发到上线八步
├── StatusBoard.tsx       # 平台状态：五组件 × 设计/实现/验收/上线
├── Release.tsx           # 发布链路：五站 + 两个还没有站点的客户端
├── data/versions.json    # 生成物，勿手改
└── App.test.tsx          # 三节结构、八步、五组件、七站
../scripts/gen-versions.mjs  # 从各组件仓内文件读版本，阶段判断写在这里
```

## 发布

推送 `site/*` tag 触发根目录 `.github/workflows/deploy-site.yml`：构建后上传 OSS 桶 `qtcloud-game-site` 并刷新 CDN `site.game.cloud.quanttide.com`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
