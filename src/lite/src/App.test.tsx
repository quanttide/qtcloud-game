import '@testing-library/jest-dom/vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

describe('量潮游戏云 lite', () => {
  afterEach(cleanup)

  it('三块结果：项目、清点、八步', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /量潮游戏云/ })).toBeInTheDocument()
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((el) => el.textContent)
    expect(h2s).toEqual(['项目', '清点 17 / 17', '八步'])
  })

  it('两个项目，各自带平台与版本', () => {
    render(<App />)
    expect(screen.getByText('摆摊串串火锅')).toBeInTheDocument()
    expect(screen.getByText('量潮 2048')).toBeInTheDocument()
    expect(screen.getByText(/TapTap · V-20261205 · App 1104157/)).toBeInTheDocument()
    expect(screen.getByText(/自有官网/)).toBeInTheDocument()
  })

  it('清点五组全过，红灯为零', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('.groups li')).toHaveLength(5)
    expect(container.querySelectorAll('.bar i')).toHaveLength(5)
    expect(screen.getByText(/红灯 0 项 · 提审前 17 \/ 17 放行/)).toBeInTheDocument()
  })

  it('八步里只有资质还是进行中', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('.steps li')).toHaveLength(8)
    expect(container.querySelectorAll('.steps .done')).toHaveLength(7)
    expect(container.querySelectorAll('.steps .doing')).toHaveLength(1)
    expect(screen.getByText('防沉迷接入声明待提交')).toBeInTheDocument()
  })

  it('没有任何按钮：这是只读看板', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('button, a, input')).toHaveLength(0)
  })
})
