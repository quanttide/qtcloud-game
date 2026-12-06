import './Games.css'
import data from './data/games.json'

// 平台管的单元是游戏：一个游戏一行——名字、渠道与版本、八步进度、清点圈。
// 能用图表示的都不写字，文字只留名称、版本号与数字。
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

const { games, steps: STEP_NAMES } = data as { games: Game[]; steps: string[] }

const ARIA =
  '正在管的游戏：摆摊串串火锅，TapTap 渠道，版本 V-20261205，八步走到第七步，资质这一步进行中，上线前清点 17 项全过；量潮 2048，自有官网渠道，不走平台八步'

// 宽版：名字在左，八步轨道在右，清点用圈收尾
const W = 960
const TOP = 46
const ROW = 88
const TRACK_X = 330
const CELL_W = 58
const CELL_GAP = 6
const RING_X = 894

// 窄版按 320 单位竖排：名字、渠道在上，轨道占满一行，清点用横条
const C_W = 320
const C_TOP = 26
const C_ROW = 96
const C_CELL_W = 34
const C_CELL_GAP = 2

function Ring({ x, done, total }: { x: number; done: number; total: number }) {
  const r = 17
  const c = 2 * Math.PI * r
  return (
    <g>
      <circle cx={x} cy={0} r={r} fill="none" stroke="#efeade" strokeWidth="6" />
      <circle
        cx={x}
        cy={0}
        r={r}
        fill="none"
        stroke="#cbbf9f"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${(done / total) * c} ${c}`}
        transform={`rotate(-90 ${x} 0)`}
      />
      <text className="ringNum" x={x} y="4" textAnchor="middle">
        {done}/{total}
      </text>
    </g>
  )
}

function Segments({ g, y, cellW, gap, x0 = 0 }: { g: Game; y: number; cellW: number; gap: number; x0?: number }) {
  if (!g.steps) {
    return (
      <rect className="seg off" x={x0} y={y} width={8 * cellW + 7 * gap} height="18" rx="9" />
    )
  }
  return (
    <>
      {g.steps.map((state, i) => (
        <rect
          key={i}
          className={`seg ${state}`}
          x={x0 + i * (cellW + gap)}
          y={y}
          width={cellW}
          height="18"
          rx="9"
        />
      ))}
    </>
  )
}

export default function Games({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="games" role="img" aria-label={ARIA}>
        <svg className="compact" viewBox={`0 0 ${C_W} ${C_TOP + games.length * C_ROW}`}>
          {games.map((g, gi) => {
            const y = C_TOP + gi * C_ROW
            return (
              <g key={g.repo} className="game">
                <text className="name" x="0" y={y + 12}>{g.name}</text>
                <text className="meta" x="0" y={y + 28}>{g.channel} · {g.version}</text>
                <Segments g={g} y={y + 36} cellW={C_CELL_W} gap={C_CELL_GAP} />
                {g.checklist ? (
                  <>
                    <rect className="barBg" x="0" y={y + 66} width={C_W - 44} height="6" rx="3" />
                    <rect
                      className="barOn"
                      x="0"
                      y={y + 66}
                      width={((g.checklist.done / g.checklist.total) * (C_W - 44))}
                      height="6"
                      rx="3"
                    />
                    <text className="ringNum" x={C_W} y={y + 72} textAnchor="end">
                      {g.checklist.done}/{g.checklist.total}
                    </text>
                  </>
                ) : (
                  <text className="offMark" x={C_W} y={y + 72} textAnchor="end">—</text>
                )}
                <line className="rule" x1="0" y1={y + C_ROW - 14} x2={C_W} y2={y + C_ROW - 14} />
              </g>
            )
          })}
        </svg>
      </div>
    )
  }

  return (
    <div className="games" role="img" aria-label={ARIA}>
      <svg viewBox={`0 0 ${W} ${TOP + games.length * ROW}`}>
        {STEP_NAMES.map((s, i) => (
          <text key={s} className="stepHead" x={TRACK_X + i * (CELL_W + CELL_GAP) + CELL_W / 2} y="18" textAnchor="middle">
            {s}
          </text>
        ))}

        {games.map((g, gi) => {
          const y = TOP + gi * ROW
          return (
            <g key={g.repo} className="game">
              <text className="name" x="0" y={y + 26}>{g.name}</text>
              <text className="meta" x="0" y={y + 46}>{g.channel} · {g.version}</text>

              <Segments g={g} y={y + 18} cellW={CELL_W} gap={CELL_GAP} x0={TRACK_X} />

              <g transform={`translate(0 ${y + 27})`}>
                {g.checklist ? (
                  <Ring x={RING_X} done={g.checklist.done} total={g.checklist.total} />
                ) : (
                  <text className="offMark" x={RING_X} y="5" textAnchor="middle">—</text>
                )}
              </g>

              <line className="rule" x1="0" y1={y + ROW - 18} x2={W} y2={y + ROW - 18} />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
