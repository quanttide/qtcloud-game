import './App.css'
import board from './data/board.json'

// 只读看板：项目到哪了、清点勾了多少、八步走到第几步、版本是什么状态。
// 数据是快照，正本在档案仓；这里不放任何会改变状态的操作。
type Project = {
  name: string
  repo: string
  platform: string
  appId: string
  devId: string
  version: string
  state: string
  note: string
}
type Group = { name: string; total: number; done: number }
type Step = { name: string; state: string; note?: string }

const { snapshot, projects, checklist, steps } = board as {
  snapshot: string
  projects: Project[]
  checklist: { project: string; groups: Group[]; red: number }
  steps: Step[]
}

const total = checklist.groups.reduce((sum, g) => sum + g.total, 0)
const done = checklist.groups.reduce((sum, g) => sum + g.done, 0)

export default function App() {
  return (
    <main className="page">
      <header className="head">
        <h1>量潮游戏云</h1>
        <p className="tag">Lite · 只看结果</p>
      </header>

      <section>
        <h2>项目</h2>
        <ul className="projects">
          {projects.map((p) => (
            <li key={p.repo} className="project">
              <div className="row">
                <b>{p.name}</b>
                <span className={p.state === '已上线' ? 'chip on' : 'chip'}>{p.state}</span>
              </div>
              <p className="meta">
                {p.platform}
                {p.version !== '—' && <> · {p.version}</>}
                {p.appId !== '—' && <> · App {p.appId}</>}
                {p.devId !== '—' && <> · Dev {p.devId}</>}
              </p>
              <p className="note">{p.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>清点 {done} / {total}</h2>
        <ul className="groups">
          {checklist.groups.map((g) => (
            <li key={g.name}>
              <div className="row">
                <span>{g.name}</span>
                <span className="num">{g.done} / {g.total}</span>
              </div>
              <div className="bar" role="img" aria-label={`${g.name} 已完成 ${g.done} 项，共 ${g.total} 项`}>
                <i style={{ width: `${(g.done / g.total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="note">
          红灯 {checklist.red} 项 · 提审前 {done} / {total} 放行
        </p>
      </section>

      <section>
        <h2>八步</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.name} className={s.state === '已完成' ? 'done' : 'doing'}>
              <span className="idx">{i + 1}</span>
              <span className="name">{s.name}</span>
              <span className="state">{s.state}</span>
              {s.note && <span className="sub">{s.note}</span>}
            </li>
          ))}
        </ol>
      </section>

      <footer className="foot">
        快照 {snapshot} · 正本在档案仓，这里只是读到的结果
      </footer>
    </main>
  )
}
