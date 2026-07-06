import Image from 'next/image'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import { MobileSidebar } from '@/components/Layout/MobileSidebar'
import { Sidebar } from '@/components/Layout/Sidebar'
import { Footer } from '@/components/Layout/Footer'
import type { ReactNode } from 'react'
import type { Locale } from '@/types'

interface MainLayoutProps {
  locale: Locale
  children: ReactNode
}

export function MainLayout({ locale, children }: MainLayoutProps) {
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
          <Image
            src="/favicon.ico"
            alt="Statistical Rethinking"
            width={20}
            height={20}
            className="shrink-0"
          />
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
        <Sidebar locale={locale} />

        <main
          id="main-content"
          className="flex-1 px-md py-lg lg:px-lg lg:py-xl"
        >
          <div className="mx-auto max-w-4xl">{children}</div>
        </main>
      </div>

      <Footer locale={locale} />
    </div>
  )
}
