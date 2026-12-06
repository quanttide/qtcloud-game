import './Split.css'
import data from './data/versions.json'

// 平台分工：五块各自在八步里管哪一段。阶段是「这块自己做到哪」，与游戏的进度分开看。
type Part = { name: string; scope: string; ver: string; stage: number }

const { parts } = data as { parts: Part[] }
const STAGES = ['设计', '实现', '验收', '上线']

export default function Split() {
  return (
    <table className="split">
      <thead>
        <tr>
          <th scope="col">这块</th>
          <th scope="col">版本</th>
          {STAGES.map((s) => (
            <th key={s} scope="col" className="stage">
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {parts.map((p) => (
          <tr key={p.scope}>
            <th scope="row">{p.name}</th>
            <td className="ver">{p.ver}</td>
            {STAGES.map((_, i) => (
              <td key={i} className="cell">
                <i className={i < p.stage ? 'on' : ''} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
