import './Value.css'

// 宣传站讲的是「替你干什么」：三件事对应三个工具，不写版本、不写进度。
const DEEDS = [
  {
    key: 'archive',
    title: '档案只有一处',
    tool: '服务端 · 命令行',
    line: 'App ID、版本规则、素材规格、踩过的坑，写一次，别处只读不抄。',
  },
  {
    key: 'gate',
    title: '提审前有人清点',
    tool: '工作台',
    line: '十七项五组，红灯不勾满不放行，证据要落到文件路径或链接。',
  },
  {
    key: 'status',
    title: '发出去看得见',
    tool: 'Lite',
    line: '审核中、已上线、广告位生效，读回来的真实状态，不是自填。',
  },
]

export default function Value() {
  return (
    <ul className="deeds">
      {DEEDS.map((d) => (
        <li key={d.key} className={`deed ${d.key}`}>
          <svg className="glyph" viewBox="0 0 60 60" aria-hidden="true">
            {d.key === 'archive' && (
              <>
                <rect x="10" y="14" width="40" height="32" rx="5" />
                <path d="M18 26h16M18 34h24M18 42h10" />
              </>
            )}
            {d.key === 'gate' && (
              <>
                <rect x="10" y="12" width="40" height="36" rx="5" />
                <path d="M18 22l3 3 5-6M18 34l3 3 5-6" />
                <path d="M32 24h10M32 36h10" />
              </>
            )}
            {d.key === 'status' && (
              <>
                <path d="M12 42l10-12 8 7 10-16 8 9" />
                <circle cx="46" cy="18" r="4" />
              </>
            )}
          </svg>
          <b>{d.title}</b>
          <span className="tool">{d.tool}</span>
          <p>{d.line}</p>
        </li>
      ))}
    </ul>
  )
}
