import '@testing-library/jest-dom/vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

describe('官网首屏', () => {
  afterEach(cleanup)

  it('三节：八步、平台替你做的三件事、已经上线', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /量潮游戏云/ })).toBeInTheDocument()
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((el) => el.textContent)
    expect(h2s).toEqual(['一个游戏的八步', '平台替你做的三件事', '已经上线'])
  })

  it('八步按一个游戏走一遍排', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('img', { name: /研发到上线八步/ })).toBeInTheDocument()
    expect(container.querySelectorAll('.flow .step')).toHaveLength(8)
  })

  it('三件事各自点名一个工具', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('.deed')).toHaveLength(3)
    for (const t of ['档案只有一处', '提审前有人清点', '发出去看得见']) {
      expect(screen.getByText(t)).toBeInTheDocument()
    }
    expect(screen.getByText('工作台')).toBeInTheDocument()
    expect(screen.getByText('Lite')).toBeInTheDocument()
  })

  it('作品只放名字、渠道与已上线，不摆版本号与进度', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('.shipped li')).toHaveLength(2)
    expect(screen.getByText('摆摊串串火锅')).toBeInTheDocument()
    expect(screen.getByText('TapTap')).toBeInTheDocument()
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/V-2026|17\/17|0\.1\.0|验收|实现中/)
  })
})
