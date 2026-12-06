import './StatusBoard.css'
import data from './data/versions.json'

// 平台状态：五个组件各自走到哪一步。版本从各自仓内文件读，阶段是人的判断（依据见 scripts/gen-versions.mjs）。
const STAGES = ['设计', '实现', '验收', '上线']

type Part = { name: string; scope: string; ver: string; stage: number }
const { parts } = data as { parts: Part[] }

const COL_X = 340
const COL_W = 112
const COL_GAP = 8
const ROW_Y = 76
const ROW_H = 46

// 窄屏版按 320 单位重排：组件名与版本竖着叠在左列，进度段让到右边
const C_W = 320
const C_SEG_X = [92, 148, 204, 260]
const C_SEG_W = 50
const C_HEAD_Y = 26
const C_ROW_TOP = 40
const C_ROW_H = 46

const ARIA =
  '平台状态：官网与 Lite 到了实现，工作台到了验收，命令行与服务端还在实现；五块都还没有上线'

export default function StatusBoard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="board" role="img" aria-label={ARIA}>
      {compact ? (
        <svg className="compact" viewBox={`0 0 ${C_W} ${C_ROW_TOP + (parts.length - 1) * C_ROW_H + 30}`}>
          {STAGES.map((s, i) => (
            <text key={s} className="head" x={C_SEG_X[i] + C_SEG_W / 2} y={C_HEAD_Y} textAnchor="middle">
              {s}
            </text>
          ))}

          {parts.map((p, i) => {
            const y = C_ROW_TOP + i * C_ROW_H
            return (
              <g key={p.scope} className={`row r${i + 1}`} style={{ animationDelay: `${0.2 + i * 0.14}s` }}>
                <text className="partName" x="0" y={y + 14}>{p.name}</text>
                <text className="partVer" x="0" y={y + 30}>{p.ver}</text>
                {STAGES.map((_, j) => (
                  <rect
                    key={j}
                    className={j < p.stage ? 'seg on' : 'seg'}
                    x={C_SEG_X[j]}
                    y={y + 9}
                    width={C_SEG_W}
                    height="16"
                    rx="8"
                    style={{ transitionDelay: `${0.3 + i * 0.14 + j * 0.06}s` }}
                  />
                ))}
              </g>
            )
          })}
        </svg>
      ) : (
        <svg viewBox="0 0 960 316">
          {STAGES.map((s, i) => (
            <text key={s} className="head" x={COL_X + i * (COL_W + COL_GAP) + COL_W / 2} y="36" textAnchor="middle">
              {s}
            </text>
          ))}

          {parts.map((p, i) => {
            const y = ROW_Y + i * ROW_H
            return (
              <g key={p.scope} className={`row r${i + 1}`} style={{ animationDelay: `${0.2 + i * 0.14}s` }}>
                <text className="partName" x="0" y={y + 6}>{p.name}</text>
                <text className="partVer" x="150" y={y + 6}>{p.ver}</text>
                {STAGES.map((_, j) => (
                  <rect
                    key={j}
                    className={j < p.stage ? 'seg on' : 'seg'}
                    x={COL_X + j * (COL_W + COL_GAP)}
                    y={y - 6}
                    width={COL_W}
                    height="18"
                    rx="9"
                    style={{ transitionDelay: `${0.3 + i * 0.14 + j * 0.06}s` }}
                  />
                ))}
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}
