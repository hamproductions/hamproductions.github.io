import { render } from '@testing-library/react'
import Scene from './Scene'
import { describe, it, vi, expect } from 'vitest'

// Mock dependencies
vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }: { children: any }) => <div>CanvasMock {children}</div>,
  useFrame: vi.fn(),
  useThree: () => ({ camera: { position: { z: 0 } } })
}))

vi.mock('@react-three/drei', () => ({
  ScrollControls: ({ children }: { children: any }) => <div>ScrollControlsMock {children}</div>,
  Scroll: ({ children }: { children: any }) => <div>ScrollMock {children}</div>,
}))

vi.mock('./Experience', () => ({
  Experience: () => <div>ExperienceMock</div>
}))

vi.mock('./Overlay', () => ({
  Overlay: () => <div>OverlayMock</div>
}))

describe('Scene', () => {
  it('renders structure correctly', () => {
    const { getByText } = render(<Scene />)
    expect(getByText('CanvasMock')).toBeInTheDocument()
    expect(getByText('ScrollControlsMock')).toBeInTheDocument()
    expect(getByText('ExperienceMock')).toBeInTheDocument()
    expect(getByText('OverlayMock')).toBeInTheDocument()
  })
})