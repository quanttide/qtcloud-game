import '@testing-library/jest-dom/vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

describe('官网首屏', () => {
  afterEach(cleanup)

  it('三节，主角是游戏：八步、游戏、平台分工', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /量潮游戏云/ })).toBeInTheDocument()
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((el) => el.textContent)
    expect(h2s).toEqual(['一个游戏的八步', '正在管的游戏', '平台分工'])
  })

  it('八步按一个游戏走一遍排', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('img', { name: /研发到上线八步/ })).toBeInTheDocument()
    for (const t of ['认证', '创建游戏', '包体', '商店资料', '分发状态', '资质', '预检提审', '发布后']) {
      expect(screen.getAllByText(t).length).toBeGreaterThan(0)
    }
    expect(container.querySelectorAll('.flow .step')).toHaveLength(8)
  })

  it('游戏两个，各自带渠道、版本、八步进度与清点的圈', () => {
    const { container } = render(<App />)
    expect(screen.getByText('摆摊串串火锅')).toBeInTheDocument()
    expect(screen.getByText('量潮 2048')).toBeInTheDocument()
    expect(screen.getByText('TapTap · V-20261205')).toBeInTheDocument()
    expect(container.querySelectorAll('.games .game')).toHaveLength(2)
    // 上平台的游戏八格轨道：5 已完成 + 1 进行中 + 2 已完成；未上平台的整条虚着
    expect(container.querySelectorAll('.seg.done')).toHaveLength(7)
    expect(container.querySelectorAll('.seg.doing')).toHaveLength(1)
    expect(container.querySelectorAll('.seg.off')).toHaveLength(1)
    expect(screen.getByText('17/17')).toBeInTheDocument()
  })

  it('平台分工：五块只留名称、版本与四段进度', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('.split tbody tr')).toHaveLength(5)
    expect(container.querySelectorAll('.split .cell i.on')).toHaveLength(11)
    // 图上说不清的解释句不再写进正文
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/清点与门禁|只看结果：|数据落地/)
  })
})
