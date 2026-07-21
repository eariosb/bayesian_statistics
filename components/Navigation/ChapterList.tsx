import { Navigation } from './Navigation'
import chaptersData from '@/lib/content/chapters.json'
import type { Chapter, Locale } from '@/types'

interface ChapterListProps {
  locale: Locale
  chapterFilter?: number[]
}

export function ChapterList({ locale, chapterFilter }: ChapterListProps) {
  const allChapters = chaptersData as Chapter[]
  const chapters = chapterFilter
    ? allChapters.filter((ch) => chapterFilter.includes(ch.chapter))
    : allChapters

  return <Navigation chapters={chapters} locale={locale} />
}
