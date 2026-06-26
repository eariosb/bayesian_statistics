import { notFound } from 'next/navigation'
import { MainLayout } from '@/components/Layout/MainLayout'
import type { Locale } from '@/types'

const locales: Locale[] = ['en', 'es']

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: localeParam } = await params
  if (!locales.includes(localeParam as Locale)) {
    notFound()
  }

  return <MainLayout locale={localeParam as Locale}>{children}</MainLayout>
}
