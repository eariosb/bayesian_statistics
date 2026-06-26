import { render, screen } from '@testing-library/react'
import { Navigation } from '@/components/Navigation/Navigation'
import type { Chapter } from '@/types'

const mockChapters: Chapter[] = [
  {
    chapter: 1,
    title: 'The Golem of Prague',
    titleEs: 'El Golem de Praga',
    sections: [
      {
        section: '1.1',
        title: 'Statistical golems',
        titleEs: 'Golems estadísticos',
        slug: 'chapter-1/1-1',
      },
      {
        section: '1.2',
        title: 'Statistical rethinking',
        titleEs: 'Repensamiento estadístico',
        slug: 'chapter-1/1-2',
      },
    ],
  },
  {
    chapter: 2,
    title: 'Small Worlds and Large Worlds',
    titleEs: 'Mundos Pequeños y Mundos Grandes',
    sections: [
      {
        section: '2.1',
        title: 'The garden of forking data',
        titleEs: 'El jardín de los caminos que bifurcan',
        slug: 'chapter-2/2-1',
      },
    ],
  },
]

jest.mock('next/navigation', () => ({
  usePathname: () => '/en/chapter-1/1-1',
}))

describe('Navigation', () => {
  it('renders the index heading', () => {
    render(<Navigation chapters={mockChapters} locale="en" />)
    expect(screen.getByText('Index')).toBeInTheDocument()
  })

  it('renders chapter titles in English', () => {
    render(<Navigation chapters={mockChapters} locale="en" />)
    expect(screen.getByText(/The Golem of Prague/)).toBeInTheDocument()
    expect(
      screen.getByText(/Small Worlds and Large Worlds/)
    ).toBeInTheDocument()
  })

  it('renders chapter titles in Spanish when locale is es', () => {
    render(<Navigation chapters={mockChapters} locale="es" />)
    expect(screen.getByText(/El Golem de Praga/)).toBeInTheDocument()
  })

  it('renders section links when chapter is expanded', () => {
    render(<Navigation chapters={mockChapters} locale="en" />)
    expect(screen.getByText('1.1 Statistical golems')).toBeInTheDocument()
    expect(screen.getByText('1.2 Statistical rethinking')).toBeInTheDocument()
  })

  it('marks the active section with aria-current', () => {
    render(<Navigation chapters={mockChapters} locale="en" />)
    const activeLink = screen.getByText('1.1 Statistical golems')
    expect(activeLink).toHaveAttribute('aria-current', 'page')
  })
})
