import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface BreadcrumbsProps {
  locale: Locale
  chapter?: number
  chapterTitle?: string
  sectionTitle?: string
}

export function Breadcrumbs({
  locale,
  chapter,
  chapterTitle,
  sectionTitle,
}: BreadcrumbsProps) {
  const dict = getDictionary(locale)

  return (
    <nav aria-label="Breadcrumbs" className="mb-lg">
      <ol className="flex items-center gap-1 text-sm text-text-secondary">
        <li>
          <Link
            href={`/${locale}`}
            className="hover:text-accent transition-colors"
          >
            {dict.home}
          </Link>
        </li>
        {chapter && chapterTitle && (
          <>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li>
              <span className="truncate">
                {dict.chapter} {chapter}: {chapterTitle}
              </span>
            </li>
          </>
        )}
        {sectionTitle && (
          <>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="text-text font-medium truncate">
              {sectionTitle}
            </li>
          </>
        )}
      </ol>
    </nav>
  )
}
