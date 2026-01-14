import { render, screen } from '@testing-library/react'
import Home from './page'
import { describe, it, expect, vi } from 'vitest'

vi.mock('./components/Scene', () => ({
  default: () => <div data-testid="scene">Scene Component</div>
}))

describe('Home', () => {
  it('renders the Scene component', () => {
    render(<Home />)
    expect(screen.getByTestId('scene')).toBeInTheDocument()
  })
})