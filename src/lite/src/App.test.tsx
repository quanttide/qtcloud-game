import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('量潮游戏云 lite', () => {
  it('渲染站点标题与占位说明', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('量潮游戏云 · Lite')
    expect(screen.getByText(/内容待上架/)).toBeInTheDocument()
  })
})
