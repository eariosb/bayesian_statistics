import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/Layout/Breadcrumbs'
import { Pagination } from '@/components/Layout/Pagination'
import chaptersData from '@/lib/content/chapters.json'
import type { Chapter, Locale } from '@/types'

const locales: Locale[] = ['en', 'es']

function findSection(slug: string) {
  const chapters = chaptersData as Chapter[]
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      if (sec.slug === slug) {
        return { chapter: ch, section: sec }
      }
    }
  }
  return null
}

function findAdjacent(slug: string) {
  const chapters = chaptersData as Chapter[]
  const allSections: { slug: string; title: string; titleEs?: string }[] = []
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      allSections.push(sec)
    }
  }
  const idx = allSections.findIndex((s) => s.slug === slug)
  return {
    prev: idx > 0 ? allSections[idx - 1] : null,
    next: idx < allSections.length - 1 ? allSections[idx + 1] : null,
  }
}

export function generateStaticParams() {
  const chapters = chaptersData as Chapter[]
  const params: { locale: string; chapter: string; section: string }[] = []
  for (const locale of locales) {
    for (const ch of chapters) {
      for (const sec of ch.sections) {
        const [chapterSlug, sectionSlug] = sec.slug.split('/')
        params.push({ locale, chapter: chapterSlug, section: sectionSlug })
      }
    }
  }
  return params
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ locale: string; chapter: string; section: string }>
}) {
  const { locale: localeStr, chapter, section } = await params
  const locale = localeStr as Locale
  const slug = `${chapter}/${section}`
  const found = findSection(slug)

  if (!found) {
    notFound()
  }

  const { chapter: ch, section: sec } = found
  const { prev, next } = findAdjacent(slug)
  const chapterTitle =
    locale === 'es' && ch.titleEs ? ch.titleEs : ch.title
  const sectionTitle =
    locale === 'es' && sec.titleEs ? sec.titleEs : sec.title

  return (
    <article className="prose prose-stone dark:prose-invert max-w-none">
      <Breadcrumbs
        locale={locale}
        chapter={ch.chapter}
        chapterTitle={chapterTitle}
        sectionTitle={sectionTitle}
      />
      <h1 className="text-2xl font-bold text-text">
        {sec.section} {sectionTitle}
      </h1>
      <p className="text-text-secondary">
        {locale === 'es'
          ? 'El contenido de esta sección estará disponible próximamente.'
          : 'Content for this section will be available soon.'}
      </p>
      <Pagination
        locale={locale}
        prevSlug={prev?.slug ?? null}
        prevTitle={
          prev
            ? locale === 'es' && prev.titleEs
              ? prev.titleEs
              : prev.title
            : undefined
        }
        nextSlug={next?.slug ?? null}
        nextTitle={
          next
            ? locale === 'es' && next.titleEs
              ? next.titleEs
              : next.title
            : undefined
        }
      />
    </article>
  )
}
