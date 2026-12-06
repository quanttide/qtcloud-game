import '@testing-library/jest-dom/vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

describe('官网首屏', () => {
  afterEach(cleanup)

  it('三个小节，顺序是研发到上线、平台状态、发布链路', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /量潮游戏云/ })).toBeInTheDocument()
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((el) => el.textContent)
    expect(h2s).toEqual(['研发到上线', '平台状态', '发布链路'])
  })

  it('八步都在，且按上四下四排', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('img', { name: /研发到上线八步/ })).toBeInTheDocument()
    for (const t of ['认证', '创建游戏', '包体', '商店资料', '分发状态', '资质', '预检提审', '发布后']) {
      expect(screen.getByText(t)).toBeInTheDocument()
    }
    expect(container.querySelectorAll('.flow .step')).toHaveLength(8)
  })

  it('状态：五个组件各自的版本与进度', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('img', { name: /平台状态/ })).toBeInTheDocument()
    for (const t of ['官网', 'Lite', '工作台', '命令行', '服务端']) {
      expect(screen.getAllByText(t).length).toBeGreaterThan(0)
    }
    expect(container.querySelectorAll('.board .row')).toHaveLength(5)
    // 已达的段：2+2+3+2+2 = 11
    expect(container.querySelectorAll('.seg.on')).toHaveLength(11)
  })

  it('发布链路：五站与两个还没有站点的客户端', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('img', { name: /发布链路：第 0 站/ })).toBeInTheDocument()
    for (const t of ['GitHub Release', 'scope tag', '构建', 'OSS 桶', 'CDN 域名', '命令行', '服务端']) {
      expect(screen.getAllByText(t).length).toBeGreaterThan(0)
    }
    expect(container.querySelectorAll('.engine .st')).toHaveLength(7)
  })
})
