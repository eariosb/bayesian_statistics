'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Languages } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { Locale } from '@/types'

interface LanguageToggleProps {
  locale: Locale
}

export function LanguageToggle({ locale }: LanguageToggleProps) {
  const pathname = usePathname()
  const otherLocale = locale === 'en' ? 'es' : 'en'

  const newPath = pathname.replace(`/${locale}`, `/${otherLocale}`)

  return (
    <Link
      href={newPath}
      className={cn(
        'flex h-[44px] items-center gap-1.5 rounded-md px-3',
        'text-text-secondary hover:text-text hover:bg-bg-secondary',
        'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        'text-sm font-medium'
      )}
      aria-label={`Switch to ${otherLocale === 'en' ? 'English' : 'Español'}`}
    >
      <Languages size={18} />
      <span>{otherLocale === 'en' ? 'EN' : 'ES'}</span>
    </Link>
  )
}
