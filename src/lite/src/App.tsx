import './App.css'
import data from './data/games.json'

// 只读看板：平台管的是游戏，所以只画游戏——一条八步轨道、一个清点进度条。
// 图上说不清的都交给 aria-label，屏幕上只留名称、版本与数字。
type Game = {
  name: string
  repo: string
  channel: string
  ids: string
  version: string
  state: string
  checklist: { done: number; total: number; red: number } | null
  steps: string[] | null
  note: string
}

const { snapshot, games, steps: STEP_NAMES } = data as {
  snapshot: string
  games: Game[]
  steps: string[]
}

const ARIA = games
  .map((g) => {
    if (!g.steps) return `${g.name}：${g.channel}，不走平台八步`
    const doing = g.steps.indexOf('doing')
    const doneCount = g.steps.filter((s) => s === 'done').length
    const tail = doing >= 0 ? `，现在卡在「${STEP_NAMES[doing]}」` : ''
    const check = g.checklist ? `，清点 ${g.checklist.done} / ${g.checklist.total}` : ''
    return `${g.name}：${g.channel}，版本 ${g.version}，八步已过 ${doneCount} 步${tail}${check}`
  })
  .join('；')

const W = 320
const BLOCK = 118
const TOP = 34
const CELL_W = 34
const CELL_GAP = 2

export default function App() {
  const height = TOP + games.length * BLOCK + 8

  return (
    <main className="page">
      <header className="head">
        <h1>量潮游戏云</h1>
        <p className="tag">Lite</p>
      </header>

      <div className="board" role="img" aria-label={ARIA}>
        <svg viewBox={`0 0 ${W} ${height}`}>
          {games.map((g, gi) => {
            const y = TOP + gi * BLOCK
            const doing = g.steps ? g.steps.indexOf('doing') : -1
            return (
              <g key={g.repo}>
                <text className="name" x="0" y={y + 14}>{g.name}</text>
                <rect
                  className={g.state === '已上线' ? 'chip on' : 'chip'}
                  x={W - 58}
                  y={y - 1}
                  width="58"
                  height="20"
                  rx="10"
                />
                <text className={g.state === '已上线' ? 'chipText on' : 'chipText'} x={W - 29} y={y + 13} textAnchor="middle">
                  {g.state}
                </text>

                <text className="meta" x="0" y={y + 32}>
                  {g.channel}{g.version !== '—' ? ` · ${g.version}` : ''}
                </text>

                {g.steps ? (
                  g.steps.map((state, i) => (
                    <rect
                      key={i}
                      className={`seg ${state}`}
                      x={i * (CELL_W + CELL_GAP)}
                      y={y + 42}
                      width={CELL_W}
                      height="14"
                      rx="7"
                    />
                  ))
                ) : (
                  <rect className="seg off" x="0" y={y + 42} width={W} height="14" rx="7" />
                )}

                {doing >= 0 && (
                  <>
                    <path
                      className="caret"
                      d={`M${doing * (CELL_W + CELL_GAP) + CELL_W / 2 - 5} ${y + 62} L${doing * (CELL_W + CELL_GAP) + CELL_W / 2 + 5} ${y + 62} L${doing * (CELL_W + CELL_GAP) + CELL_W / 2} ${y + 68} Z`}
                    />
                    <text className="doing" x={doing * (CELL_W + CELL_GAP) + CELL_W / 2} y={y + 80} textAnchor="middle">
                      {STEP_NAMES[doing]}
                    </text>
                  </>
                )}

                {g.checklist && (
                  <>
                    <rect className="barBg" x="0" y={y + (doing >= 0 ? 90 : 66)} width={W - 48} height="6" rx="3" />
                    <rect
                      className="barOn"
                      x="0"
                      y={y + (doing >= 0 ? 90 : 66)}
                      width={((g.checklist.done / g.checklist.total) * (W - 48))}
                      height="6"
                      rx="3"
                    />
                    <text className="num" x={W} y={y + (doing >= 0 ? 96 : 72)} textAnchor="end">
                      {g.checklist.done}/{g.checklist.total}
                    </text>
                  </>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <footer className="foot">快照 {snapshot}</footer>
    </main>
  )
}
