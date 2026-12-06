import { useEffect, useState } from 'react'
import './App.css'
import Flow from './Flow'
import StatusBoard from './StatusBoard'
import Release from './Release'

// 56rem 以下三张图换成紧凑版：再宽就放得下原图，再窄原图缩到看不清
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

      <section>
        <h2>研发到上线</h2>
        <Flow compact={narrow} />
      </section>

      <section>
        <h2>平台状态</h2>
        <StatusBoard compact={narrow} />
      </section>

      <section>
        <h2>发布链路</h2>
        <Release compact={narrow} />
      </section>
    </main>
  )
}

export default App
