import { ChapterList } from '@/components/Navigation/ChapterList'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import { MobileSidebar } from '@/components/Layout/MobileSidebar'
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-md focus:top-md focus:z-50 focus:rounded-md focus:bg-accent focus:px-md focus:py-sm focus:text-white"
      >
        Skip to content
      </a>
      <header className="bg-bg/95 sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border px-md backdrop-blur lg:px-lg">
        <div className="flex items-center gap-md">
          <MobileSidebar locale={locale} />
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
          className="w-sidebar sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-y-auto border-r border-border lg:block"
          aria-label={dict.tableOfContents}
        >
          <ChapterList locale={locale} />
        </aside>

        <main
          id="main-content"
          className="flex-1 px-md py-lg lg:px-lg lg:py-xl"
        >
          <div className="mx-auto max-w-content">{children}</div>
        </main>
      </div>
    </div>
  )
}
