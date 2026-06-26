import { ChapterList } from '@/components/Navigation/ChapterList'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import type { ReactNode } from 'react'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface MainLayoutProps {
  locale: Locale
  children: ReactNode
}

export function MainLayout({ locale, children }: MainLayoutProps) {
  const dict = getDictionary(locale)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-bg/95 px-lg backdrop-blur">
        <div className="flex items-center gap-md">
          <span className="text-sm font-semibold text-text">
            Statistical Rethinking
          </span>
        </div>
        <div className="flex items-center gap-sm">
          <LanguageToggle locale={locale} />
          <ThemeToggle />
        </div>
      </header>

      <div className="flex flex-1">
        <aside
          className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-sidebar shrink-0 border-r border-border lg:block"
          aria-label={dict.tableOfContents}
        >
          <ChapterList locale={locale} />
        </aside>

        <main className="flex-1 px-lg py-xl">
          <div className="mx-auto max-w-content">{children}</div>
        </main>
      </div>
    </div>
  )
}
