import { render, screen } from '@testing-library/react'
import { CodeRunner } from '@/components/CodeRunner/CodeRunner'

jest.mock('@/lib/hooks/useWebR', () => ({
  useWebR: () => ({
    isReady: false,
    isLoading: false,
    error: null,
    init: jest.fn(),
    evalR: jest.fn(),
    evalRStrings: jest.fn(),
  }),
}))

describe('CodeRunner', () => {
  it('renders the caption', () => {
    render(<CodeRunner code="x <- 1" caption="R code 2.1" />)
    expect(screen.getByText('R code 2.1')).toBeInTheDocument()
  })

  it('renders the code in a pre block', () => {
    render(<CodeRunner code="x <- 1" caption="Test" />)
    expect(screen.getByText('x <- 1')).toBeInTheDocument()
  })

  it('renders a Run button', () => {
    render(<CodeRunner code="x <- 1" caption="Test" />)
    const runButton = screen.getByRole('button', { name: /Run/i })
    expect(runButton).toBeInTheDocument()
  })

  it('renders default caption when none provided', () => {
    render(<CodeRunner code="x <- 1" />)
    expect(screen.getByText('R Code')).toBeInTheDocument()
  })

  it('shows WebR hint text before running', () => {
    render(<CodeRunner code="x <- 1" caption="Test" />)
    expect(screen.getByText(/Click/)).toBeInTheDocument()
    expect(screen.getAllByText('Run').length).toBeGreaterThanOrEqual(1)
  })
})
