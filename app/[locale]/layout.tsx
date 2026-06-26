import { notFound } from 'next/navigation'
import { MainLayout } from '@/components/Layout/MainLayout'
import type { Locale } from '@/types'

const locales: Locale[] = ['en', 'es']

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  void params.then((p) => {
    if (!locales.includes(p.locale as Locale)) {
      notFound()
    }
  })

  return (
    <MainLayout locale={'en' as Locale}>
      {children}
    </MainLayout>
  )
}
