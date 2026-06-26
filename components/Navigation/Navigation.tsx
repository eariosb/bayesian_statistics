'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils/cn'
import type { Chapter, Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface NavigationProps {
  chapters: Chapter[]
  locale: Locale
}

export function Navigation({ chapters, locale }: NavigationProps) {
  const pathname = usePathname()
  const dict = getDictionary(locale)

  const activeSlug = useMemo(() => {
    const match = pathname.match(/\/(?:en|es)\/(.+)/)
    return match ? match[1] : ''
  }, [pathname])

  const activeChapter = useMemo(() => {
    const chapterMatch = activeSlug.match(/^chapter-(\d+)/)
    return chapterMatch ? parseInt(chapterMatch[1]) : null
  }, [activeSlug])

  const [expandedChapters, setExpandedChapters] = useState<Set<number>>(
    new Set(activeChapter ? [activeChapter] : [])
  )

  const toggleChapter = (num: number) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev)
      if (next.has(num)) {
        next.delete(num)
      } else {
        next.add(num)
      }
      return next
    })
  }

  return (
    <nav
      className="sidebar-scroll flex h-full flex-col overflow-y-auto p-md"
      aria-label={dict.tableOfContents}
    >
      <h2 className="mb-lg text-sm font-semibold uppercase tracking-wide text-text-secondary">
        {dict.index}
      </h2>
      <ul className="space-y-1">
        {chapters.map((ch) => {
          const isExpanded = expandedChapters.has(ch.chapter)
          const isActiveChapter = activeChapter === ch.chapter
          const chapterTitle = locale === 'es' && ch.titleEs ? ch.titleEs : ch.title

          return (
            <li key={ch.chapter}>
              {ch.sections.length > 0 ? (
                <button
                  onClick={() => toggleChapter(ch.chapter)}
                  className={cn(
                    'flex w-full items-center gap-1 rounded-md px-sm py-1.5 text-left',
                    'text-sm font-medium transition-colors hover:bg-bg-secondary',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                    isActiveChapter && 'text-accent'
                  )}
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? (
                    <ChevronDown size={14} className="shrink-0" />
                  ) : (
                    <ChevronRight size={14} className="shrink-0" />
                  )}
                  <span className="truncate">
                    {ch.chapter}. {chapterTitle}
                  </span>
                </button>
              ) : (
                <Link
                  href={`/${locale}/${ch.chapter === 15 ? 'chapter-15' : ''}`}
                  className={cn(
                    'flex w-full items-center gap-1 rounded-md px-sm py-1.5 text-left',
                    'text-sm font-medium transition-colors hover:bg-bg-secondary',
                    isActiveChapter && 'text-accent'
                  )}
                >
                  <ChevronRight size={14} className="shrink-0 opacity-0" />
                  <span className="truncate">
                    {ch.chapter}. {chapterTitle}
                  </span>
                </Link>
              )}

              {isExpanded && ch.sections.length > 0 && (
                <ul className="ml-md mt-1 space-y-0.5 border-l border-border pl-sm">
                  {ch.sections.map((sec) => {
                    const sectionTitle =
                      locale === 'es' && sec.titleEs ? sec.titleEs : sec.title
                    const isActive = activeSlug === sec.slug

                    return (
                      <li key={sec.slug}>
                        <Link
                          href={`/${locale}/${sec.slug}`}
                          className={cn(
                            'block rounded-sm px-sm py-1 text-sm transition-colors',
                            'hover:bg-bg-secondary hover:text-text',
                            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                            isActive
                              ? 'font-medium text-accent'
                              : 'text-text-secondary'
                          )}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          {sec.section} {sectionTitle}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
