import './Flow.css'

// 一个游戏从上线前的认证到上线后的回写，八步。上排四步是「进得去」，下排四步是「发得出」。
const STEPS = ['认证', '创建游戏', '包体', '商店资料', '分发状态', '资质', '预检提审', '发布后']

const CARD_W = 205
const CARD_H = 72
const GAP = 28
const ROW_Y = [24, 148]
const X0 = 20

// 窄屏版按 320 单位分两列排：一步一卡，箭头跟着走
const C_W = 320
const C_CARD_W = 142
const C_CARD_H = 46
const C_COL_X = [8, 170]
const C_GAP_Y = 16

const ARIA =
  '研发到上线八步：认证、创建游戏、包体、商店资料，这四步做完才进得去平台；分发状态、资质、预检提审、发布后，这四步做完才发得出。资质这一步现在是进行中——防沉迷接入声明还没提交'

export default function Flow({ compact = false }: { compact?: boolean }) {
  const rows = [STEPS.slice(0, 4), STEPS.slice(4)]
  const cRowH = C_CARD_H + C_GAP_Y
  const cH = 12 + 4 * cRowH

  return (
    <div className="flow" role="img" aria-label={ARIA}>
      {compact ? (
        <svg className="compact" viewBox={`0 0 ${C_W} ${cH}`}>
          {/* 窄屏两列排：一列到底再换列，编号仍是 1 到 8 */}
          {STEPS.map((label, i) => {
            const x = C_COL_X[i % 2]
            const y = 12 + Math.floor(i / 2) * cRowH
            return (
              <g key={label} className="step" style={{ animationDelay: `${i * 0.09}s` }}>
                <rect className="card" x={x} y={y} width={C_CARD_W} height={C_CARD_H} rx="11" />
                <text className="idx" x={x + 11} y={y + 20}>{i + 1}</text>
                <text className="name" x={x + C_CARD_W / 2 + 6} y={y + C_CARD_H / 2 + 5} textAnchor="middle">
                  {label}
                </text>
                {i % 2 === 0 && (
                  <path className="wire" d={`M${x + C_CARD_W + 2} ${y + C_CARD_H / 2} L${x + C_CARD_W + 18} ${y + C_CARD_H / 2}`} />
                )}
              </g>
            )
          })}
        </svg>
      ) : (
        <svg viewBox="0 0 960 260">
          {rows.map((row, ri) =>
            row.map((label, ci) => {
              const i = ri * 4 + ci
              const x = X0 + ci * (CARD_W + GAP)
              const y = ROW_Y[ri]
              return (
                <g key={label} className="step" style={{ animationDelay: `${i * 0.09}s` }}>
                  <rect className="card" x={x} y={y} width={CARD_W} height={CARD_H} rx="14" />
                  <text className="idx" x={x + 16} y={y + 26}>{i + 1}</text>
                  <text className="name" x={x + CARD_W / 2 + 10} y={y + CARD_H / 2 + 6} textAnchor="middle">
                    {label}
                  </text>
                  {ci < 3 && (
                    <path
                      className="wire"
                      d={`M${x + CARD_W + 4} ${y + CARD_H / 2} L${x + CARD_W + GAP - 6} ${y + CARD_H / 2}`}
                    />
                  )}
                </g>
              )
            }),
          )}
          {/* 上排末尾折回下排开头：先下行，再横回左边，最后落进第 5 步 */}
          <path
            className="wire turn"
            d={`M${X0 + 3 * (CARD_W + GAP) + CARD_W / 2} ${ROW_Y[0] + CARD_H + 4}
                L${X0 + 3 * (CARD_W + GAP) + CARD_W / 2} ${ROW_Y[0] + CARD_H + GAP / 2}
                L${X0 + CARD_W / 2} ${ROW_Y[0] + CARD_H + GAP / 2}
                L${X0 + CARD_W / 2} ${ROW_Y[1] - 8}`}
          />
        </svg>
      )}
    </div>
  )
}
