'use client'

import { useEffect, useState } from 'react'
import { List } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface TocItem {
  id: string
  text: string
  level: number
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const article = document.querySelector('article')
    if (!article) return

    const elements = Array.from(
      article.querySelectorAll('h2, h3')
    ) as HTMLElement[]

    const items: TocItem[] = elements.map((el) => {
      const text = el.textContent || ''
      const id =
        el.id ||
        text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '')
      el.id = id
      return {
        id,
        text: text.replace(/^\d+\.\d+\.*\s*/, '').trim(),
        level: el.tagName === 'H2' ? 2 : 3,
      }
    })

    setHeadings(items)

    if (items.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-80px 0px -70% 0px',
        threshold: 0,
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [])

  if (headings.length === 0) return null

  return (
    <nav aria-label="On this page" className="sidebar-scroll">
      <div className="mb-sm flex items-center gap-xs px-sm text-xs font-semibold uppercase tracking-wide text-text-secondary">
        <List size={14} />
        <span>On this page</span>
      </div>
      <ul className="space-y-0">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn(
                'block border-l-2 py-0.5 text-sm transition-all',
                heading.level === 3 ? 'pl-lg' : 'pl-sm',
                activeId === heading.id
                  ? 'border-accent font-medium text-accent'
                  : 'border-border text-text-secondary hover:border-text-secondary hover:text-text'
              )}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
