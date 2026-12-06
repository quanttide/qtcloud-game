// 跨 scope 的版本事实：只在这里读仓内文件，官网吃这一份输出。
// 阶段（stage）不按版本号推，是人的判断，依据写在 STAGE_NOTE 里：
// 1 设计、2 实现、3 验收、4 上线。
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.resolve(import.meta.dirname, '..')
const OUT = path.join(SRC, 'site/src/data/versions.json')

const STAGE_NOTE = {
  site: '2 实现 · 三节图与文案在，未打 site tag 发布',
  lite: '2 实现 · 项目档案与八步状态有真数据，未打 lite tag 发布',
  studio: '3 验收 · 清点单在 V-20261205 发版里跑过 17/17 放行，未发布',
  cli: '2 实现 · health 探活可用，没有发布站',
  provider: '2 实现 · /health 与测试在，未部署',
}

const read = (p) => fs.readFileSync(p, 'utf8')

const grab = (file, re) => {
  const m = read(path.join(SRC, file)).match(re)
  if (!m) throw new Error(`读不到版本号：${file}`)
  return m[1]
}

const parts = [
  { name: '官网', scope: 'site', ver: grab('site/package.json', /"version":\s*"([^"]+)"/), stage: 2 },
  { name: 'Lite', scope: 'lite', ver: grab('lite/package.json', /"version":\s*"([^"]+)"/), stage: 2 },
  { name: '工作台', scope: 'studio', ver: grab('studio/pubspec.yaml', /^version:\s*(\S+)/m), stage: 3 },
  { name: '命令行', scope: 'cli', ver: grab('cli/Cargo.toml', /^version\s*=\s*"([^"]+)"/m), stage: 2 },
  // 服务端还没有版本号：go.mod 不写版本，CHANGELOG 里也还没有条目
  { name: '服务端', scope: 'provider', ver: '—', stage: 2 },
]

const payload = { generatedAt: new Date().toISOString(), parts, stageNote: STAGE_NOTE }
fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, JSON.stringify(payload, null, 2) + '\n', 'utf8')
console.log(`versions.json → ${path.relative(SRC, OUT)}：${parts.length} 个组件`)

// 游戏看板：平台管理的单元是游戏，数据只有一份（src/data/games.json），官网与 Lite 各吃一份拷贝
const GAMES_SRC = path.join(SRC, 'data/games.json')
const GAME_OUTS = ['site/src/data/games.json', 'lite/src/data/games.json']
const games = fs.readFileSync(GAMES_SRC, 'utf8')
for (const out of GAME_OUTS) {
  const target = path.join(SRC, out)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, games, 'utf8')
}
console.log(`games.json → ${GAME_OUTS.length} 处：${JSON.parse(games).games.length} 个游戏`)
