# qtcloud-game-site

量潮游戏云的**对外展示站**（React + TypeScript + Vite），脚手架对齐 qtcloud-product 的 `src/site`：首屏一句话加三节图——一个游戏的八步、正在管的游戏、平台分工。主角是游戏，不是组件：组件只说明谁在哪一段干活。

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
├── Flow.tsx              # 一个游戏的八步
├── Games.tsx             # 正在管的游戏：八步轨道 + 清点圈
├── Split.tsx             # 平台分工：五块 × 设计/实现/验收/上线
├── data/versions.json    # 生成物，勿手改
├── data/games.json       # 生成物，正本是 ../data/games.json
└── App.test.tsx          # 三节结构、八步、两个游戏、五块分工
../scripts/gen-versions.mjs  # 从各组件仓内文件读版本 + 把 games.json 拷成两份
```

## 发布

推送 `site/*` tag 触发根目录 `.github/workflows/deploy-site.yml`：构建后上传 OSS 桶 `qtcloud-game-site` 并刷新 CDN `game.cloud.quanttide.com`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
