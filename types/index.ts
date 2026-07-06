import type { ReactNode } from 'react'

export interface Section {
  section: string
  title: string
  titleEs?: string
  slug: string
}

export interface Chapter {
  chapter: number
  title: string
  titleEs?: string
  sections: Section[]
}

export interface MDXFrontmatter {
  title: string
  chapter: number
  section: string
  slug: string
  prev: string | null
  next: string | null
  toc: boolean
}

export type Locale = 'en' | 'es'

export interface CodeRunnerProps {
  code: string
  caption?: string
}

export interface RethinkingProps {
  children: ReactNode
}

export interface OverthinkingProps {
  children: ReactNode
}
