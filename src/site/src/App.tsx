import { useEffect, useState } from 'react'
import './App.css'
import Flow from './Flow'
import Value from './Value'
import Shipped from './Shipped'

// 56rem 以下流程图换紧凑版：再宽就放得下原图，再窄原图缩到看不清
const NARROW = '(max-width: 56rem)'

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia?.(NARROW).matches ?? false)
  useEffect(() => {
    const mq = window.matchMedia?.(NARROW)
    if (!mq) return
    const on = () => setNarrow(mq.matches)
    on()
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return narrow
}

function App() {
  const narrow = useNarrow()
  return (
    <main className="page">
      <h1>量潮游戏云</h1>
      <p className="lede">一个游戏从认证到上线，每一步都留下证据。</p>

      <section>
        <h2>一个游戏的八步</h2>
        <Flow compact={narrow} />
      </section>

      <section>
        <h2>平台替你做的三件事</h2>
        <Value />
      </section>

      <section>
        <h2>已经上线</h2>
        <Shipped />
      </section>
    </main>
  )
}

export default App
