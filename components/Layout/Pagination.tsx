import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { cn } from '@/lib/utils/cn'

interface PaginationProps {
  locale: Locale
  prevSlug: string | null
  prevTitle?: string
  nextSlug: string | null
  nextTitle?: string
}

export function Pagination({
  locale,
  prevSlug,
  prevTitle,
  nextSlug,
  nextTitle,
}: PaginationProps) {
  const dict = getDictionary(locale)

  return (
    <div className="mt-2xl flex items-center justify-between gap-md border-t border-border pt-xl">
      {prevSlug ? (
        <Link
          href={`/${locale}/${prevSlug}`}
          className={cn(
            'group flex min-h-[44px] flex-1 items-center gap-sm rounded-md p-md',
            'transition-colors hover:bg-bg-secondary',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
          )}
        >
          <ArrowLeft
            size={18}
            className="text-text-secondary group-hover:text-accent"
          />
          <div className="text-left">
            <div className="text-xs text-text-secondary">{dict.previous}</div>
            <div className="text-sm font-medium text-text truncate">
              {prevTitle}
            </div>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {nextSlug ? (
        <Link
          href={`/${locale}/${nextSlug}`}
          className={cn(
            'group flex min-h-[44px] flex-1 items-center justify-end gap-sm rounded-md p-md text-right',
            'transition-colors hover:bg-bg-secondary',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
          )}
        >
          <div>
            <div className="text-xs text-text-secondary">{dict.next}</div>
            <div className="text-sm font-medium text-text truncate">
              {nextTitle}
            </div>
          </div>
          <ArrowRight
            size={18}
            className="text-text-secondary group-hover:text-accent"
          />
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  )
}
