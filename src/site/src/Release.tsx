import { useEffect, useState } from 'react'
import './Release.css'

// 图自己说话：五站横着走完；命令行与服务端还没有站点，用虚线成对挂在末尾
const PHASES = 6
const DUR = 1500

type Station = { cls: string; idx: string; name: string }

const STATIONS: Station[] = [
  { cls: 's0', idx: '0', name: 'GitHub Release' },
  { cls: 's1', idx: '1', name: 'scope tag' },
  { cls: 's2', idx: '2', name: '构建' },
  { cls: 's3', idx: '3', name: 'OSS 桶' },
  { cls: 's4', idx: '4', name: 'CDN 域名' },
]

// 宽版：五站横排，实线串联，末端分两支给还没有站点的两个客户端
const CARD_W = 160
const CARD_H = 76
const GAP = 30
const X0 = 20
const ROW_Y = 40
const GHOST_Y = 210

// 窄屏版按 320 单位竖排
const C_W = 320
const C_CARD_X = 30
const C_CARD_W = 260
const C_CARD_H = 66
const C_ST_Y = [6, 96, 186, 276, 366]
const C_GHOST_Y = 466
const C_H = 540

const ARIA =
  '发布链路：第 0 站 GitHub Release 出制品；第 1 站打 scope tag，site、lite、studio 各一条；第 2 站构建；第 3 站上传 OSS 桶；第 4 站挂上 CDN 域名。命令行与服务端走容器镜像，还没有站点'

export default function Release({ compact = false }: { compact?: boolean }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const id = window.setTimeout(() => setPhase(still ? PHASES : 1), 450)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (phase < 1 || phase >= PHASES) return
    const id = window.setTimeout(() => setPhase((p) => p + 1), DUR)
    return () => window.clearTimeout(id)
  }, [phase])

  if (compact) {
    return (
      <div className="engine" data-phase={phase} role="img" aria-label={ARIA}>
        <svg className="compact" viewBox={`0 0 ${C_W} ${C_H}`}>
          {C_ST_Y.slice(0, -1).map((y, i) => (
            <path key={i} className="wire" d={`M${C_W / 2} ${y + C_CARD_H + 2} L${C_W / 2} ${C_ST_Y[i + 1] - 8}`} />
          ))}

          {STATIONS.map((s, i) => (
            <g key={s.cls} className={`st ${s.cls}`}>
              <rect className="card" x={C_CARD_X} y={C_ST_Y[i]} width={C_CARD_W} height={C_CARD_H} rx="14" />
              <text className="idx" x={C_CARD_X + 16} y={C_ST_Y[i] + 22}>{s.idx}</text>
              <text className="name" x={C_W / 2} y={C_ST_Y[i] + 42} textAnchor="middle">{s.name}</text>
              <circle className="dot" cx={C_CARD_X + C_CARD_W - 18} cy={C_ST_Y[i] + 21} r="6" />
            </g>
          ))}

          <path className="ghost" d={`M160 ${C_ST_Y[4] + C_CARD_H + 2} L160 ${C_GHOST_Y - 10} L66 ${C_GHOST_Y - 10} L66 ${C_GHOST_Y}`} />
          <path className="ghost" d={`M160 ${C_ST_Y[4] + C_CARD_H + 2} L160 ${C_GHOST_Y - 10} L254 ${C_GHOST_Y - 10} L254 ${C_GHOST_Y}`} />

          <g className="st ghostCard">
            <rect className="ghostCard" x="2" y={C_GHOST_Y} width="128" height="56" rx="13" />
            <text className="name" x="66" y={C_GHOST_Y + 34} textAnchor="middle">命令行</text>
          </g>
          <g className="st ghostCard">
            <rect className="ghostCard" x="190" y={C_GHOST_Y} width="128" height="56" rx="13" />
            <text className="name" x="254" y={C_GHOST_Y + 34} textAnchor="middle">服务端</text>
          </g>
        </svg>
      </div>
    )
  }

  const midY = ROW_Y + CARD_H / 2
  const lastX = X0 + 4 * (CARD_W + GAP) + CARD_W / 2

  return (
    <div className="engine" data-phase={phase} role="img" aria-label={ARIA}>
      <svg viewBox="0 0 960 300">
        {STATIONS.slice(0, -1).map((_, i) => {
          const x = X0 + i * (CARD_W + GAP) + CARD_W
          return <path key={i} className="wire" d={`M${x + 4} ${midY} L${x + GAP - 6} ${midY}`} />
        })}

        {STATIONS.map((s, i) => (
          <g key={s.cls} className={`st ${s.cls}`}>
            <rect className="card" x={X0 + i * (CARD_W + GAP)} y={ROW_Y} width={CARD_W} height={CARD_H} rx="15" />
            <text className="idx" x={X0 + i * (CARD_W + GAP) + 16} y={ROW_Y + 24}>{s.idx}</text>
            <text className="name" x={X0 + i * (CARD_W + GAP) + CARD_W / 2} y={ROW_Y + 50} textAnchor="middle">
              {s.name}
            </text>
            <circle className="dot" cx={X0 + i * (CARD_W + GAP) + CARD_W - 20} cy={ROW_Y + CARD_H - 18} r="7" />
          </g>
        ))}

        {/* 未定的两支：命令行与服务端都还没有站点 */}
        <path className="ghost" d={`M${lastX} ${ROW_Y + CARD_H + 4} L${lastX} ${GHOST_Y - 24} L${lastX - 110} ${GHOST_Y - 24} L${lastX - 110} ${GHOST_Y}`} />
        <path className="ghost" d={`M${lastX} ${ROW_Y + CARD_H + 4} L${lastX} ${GHOST_Y - 24} L${lastX + 110} ${GHOST_Y - 24} L${lastX + 110} ${GHOST_Y}`} />

        <g className="st ghostCard">
          <rect className="ghostCard" x={lastX - 200} y={GHOST_Y} width="180" height="56" rx="14" />
          <text className="name" x={lastX - 110} y={GHOST_Y + 34} textAnchor="middle">命令行</text>
        </g>
        <g className="st ghostCard">
          <rect className="ghostCard" x={lastX + 20} y={GHOST_Y} width="180" height="56" rx="14" />
          <text className="name" x={lastX + 110} y={GHOST_Y + 34} textAnchor="middle">服务端</text>
        </g>
      </svg>
    </div>
  )
}
