import type { MetadataRoute } from 'next'
import chaptersData from '@/lib/content/chapters.json'
import type { Chapter } from '@/types'

export const dynamic = 'force-static'

const BASE_URL = 'https://statistical-rethinking-interactive.netlify.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const chapters = chaptersData as Chapter[]
  const locales = ['en', 'es']
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    entries.push({
      url: `${BASE_URL}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    })

    for (const ch of chapters) {
      for (const sec of ch.sections) {
        entries.push({
          url: `${BASE_URL}/${locale}/${sec.slug}`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: 0.8,
        })
      }
    }
  }

  return entries
}
