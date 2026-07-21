'use client'

import { usePathname } from 'next/navigation'
import { Breadcrumbs } from '@/components/Layout/Breadcrumbs'
import { Pagination } from '@/components/Layout/Pagination'
import { TableOfContents } from '@/components/Content/TableOfContents'
import { VideoLecture } from '@/components/Content/VideoLecture'
import chaptersData from '@/lib/content/chapters.json'
import { getVideoForSlug } from '@/lib/content/videos'
import type { Chapter, Locale, Section } from '@/types'
import type { ReactNode } from 'react'

const chapters = chaptersData as Chapter[]

const allSections: Section[] = []
for (const ch of chapters) {
  for (const sec of ch.sections) {
    allSections.push(sec)
  }
}

function findSection(
  slug: string
): { chapter: Chapter; section: Section } | null {
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      if (sec.slug === slug) {
        return { chapter: ch, section: sec }
      }
    }
  }
  return null
}

function findAdjacent(slug: string): {
  prev: Section | null
  next: Section | null
} {
  const idx = allSections.findIndex((s) => s.slug === slug)
  return {
    prev: idx > 0 ? allSections[idx - 1] : null,
    next: idx < allSections.length - 1 ? allSections[idx + 1] : null,
  }
}

export function SectionShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  const parts = pathname.split('/').filter(Boolean)
  const locale = (
    parts[0] === 'en' || parts[0] === 'es' ? parts[0] : 'en'
  ) as Locale
  const chapterSlug = parts[1] || ''
  const sectionSlug = parts[2] || ''
  const slug = `${chapterSlug}/${sectionSlug}`

  const found = findSection(slug)
  if (!found) return <>{children}</>

  const { chapter: ch, section: sec } = found
  const { prev, next } = findAdjacent(slug)
  const chapterTitle = locale === 'es' && ch.titleEs ? ch.titleEs : ch.title
  const sectionTitle = locale === 'es' && sec.titleEs ? sec.titleEs : sec.title

  const prevTitle = prev
    ? locale === 'es' && prev.titleEs
      ? prev.titleEs
      : prev.title
    : undefined
  const nextTitle = next
    ? locale === 'es' && next.titleEs
      ? next.titleEs
      : next.title
    : undefined

  const video = getVideoForSlug(slug)
  const videoTitle = locale === 'es' ? video?.titleEs : video?.title

  return (
    <div className="flex gap-xl">
      <article className="prose prose-stone max-w-none flex-1 dark:prose-invert">
        <Breadcrumbs
          locale={locale}
          chapter={ch.chapter}
          chapterTitle={chapterTitle}
          sectionTitle={sectionTitle}
        />
        <h1 className="text-2xl font-bold text-text">
          {sec.section} {sectionTitle}
        </h1>
        {video && (
          <VideoLecture
            youtubeId={video.youtubeId}
            title={videoTitle}
            locale={locale}
          />
        )}
        {children}
        <Pagination
          locale={locale}
          prevSlug={prev?.slug ?? null}
          prevTitle={prevTitle}
          nextSlug={next?.slug ?? null}
          nextTitle={nextTitle}
        />
      </article>
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto py-lg pr-sm xl:block">
        <TableOfContents />
      </aside>
    </div>
  )
}
