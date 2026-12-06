# qtcloud-game-site

量潮游戏云的**对外展示站**（React + TypeScript + Vite），脚手架对齐 qtcloud-product 的 `src/site`：宣传站：一句话定位加三节——一个游戏的八步、平台替你做的三件事、已经上线的作品。这里不摆版本号、进度与内部组件分工，那些是内部信息。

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
├── Value.tsx             # 平台替你做的三件事（档案 / 清点 / 状态）
├── Shipped.tsx           # 已经上线的作品
├── data/games.json       # 生成物，正本是 ../data/games.json
└── App.test.tsx          # 三节结构、八步、三件事、作品不带内部状态
../scripts/copy-games.mjs    # 把 games.json 拷成 site / lite 两份
```

## 发布

推送 `site/*` tag 触发根目录 `.github/workflows/deploy-site.yml`：构建后上传 OSS 桶 `qtcloud-game-site` 并刷新 CDN `game.cloud.quanttide.com`。

## 许可

随仓库 [Apache 2.0](../../LICENSE)。
