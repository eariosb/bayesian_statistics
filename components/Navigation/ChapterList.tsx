import { Navigation } from './Navigation'
import chaptersData from '@/lib/content/chapters.json'
import type { Chapter, Locale } from '@/types'

interface ChapterListProps {
  locale: Locale
}

export function ChapterList({ locale }: ChapterListProps) {
  const chapters = chaptersData as Chapter[]

  return <Navigation chapters={chapters} locale={locale} />
}
