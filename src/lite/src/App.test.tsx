import '@testing-library/jest-dom/vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

describe('量潮游戏云 lite', () => {
  afterEach(cleanup)

  it('只画游戏：两个名字、各自版本与状态', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /量潮游戏云/ })).toBeInTheDocument()
    expect(screen.getByText('摆摊串串火锅')).toBeInTheDocument()
    expect(screen.getByText('量潮 2048')).toBeInTheDocument()
    expect(screen.getByText('TapTap · V-20261205')).toBeInTheDocument()
    expect(screen.getAllByText('已上线')).toHaveLength(2)
  })

  it('上平台的画出八步轨道与清点条，未上平台的整条虚着', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('.seg.done')).toHaveLength(7)
    expect(container.querySelectorAll('.seg.doing')).toHaveLength(1)
    expect(container.querySelectorAll('.seg.off')).toHaveLength(1)
    expect(screen.getByText('17/17')).toBeInTheDocument()
    expect(screen.getByText('资质')).toBeInTheDocument()
  })

  it('读屏能听到整句，屏幕上只剩图', () => {
    render(<App />)
    const board = screen.getByRole('img')
    expect(board).toHaveAccessibleName(/摆摊串串火锅.+资质.+清点 17 \/ 17/)
    expect(board).toHaveAccessibleName(/量潮 2048：自有官网，不走平台八步/)
  })

  it('没有任何按钮：这是只读看板', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('button, a, input')).toHaveLength(0)
  })
})
