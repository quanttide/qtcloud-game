// 游戏看板：平台管理的单元是游戏，数据只有一份（src/data/games.json），官网与 Lite 各吃一份拷贝。
import fs from 'node:fs'
import path from 'node:path'

const SRC = path.resolve(import.meta.dirname, '..')
const GAMES_SRC = path.join(SRC, 'data/games.json')
const GAME_OUTS = ['site/src/data/games.json', 'lite/src/data/games.json']
const games = fs.readFileSync(GAMES_SRC, 'utf8')
for (const out of GAME_OUTS) {
  const target = path.join(SRC, out)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, games, 'utf8')
}
console.log(`games.json → ${GAME_OUTS.length} 处：${JSON.parse(games).games.length} 个游戏`)
