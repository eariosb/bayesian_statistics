import Link from 'next/link'
import { BookOpen, Calculator, Code2, Globe2 } from 'lucide-react'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'
import chaptersData from '@/lib/content/chapters.json'
import type { Chapter } from '@/types'

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  return params.then((p) => {
    const locale = p.locale as Locale
    const dict = getDictionary(locale)
    const chapters = chaptersData as Chapter[]

    return (
      <div className="prose prose-stone max-w-none dark:prose-invert">
        <h1 className="text-3xl font-bold text-text">{dict.welcomeTitle}</h1>
        <p className="text-text-secondary">{dict.welcomeDesc}</p>

        <div className="my-xl grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-bg-secondary p-lg">
            <BookOpen className="mb-sm text-accent" size={24} />
            <h3 className="text-sm font-semibold text-text">{dict.theory}</h3>
            <p className="text-xs text-text-secondary">{dict.theoryDesc}</p>
          </div>
          <div className="rounded-lg border border-border bg-bg-secondary p-lg">
            <Calculator className="mb-sm text-accent" size={24} />
            <h3 className="text-sm font-semibold text-text">
              {dict.mathFormulas}
            </h3>
            <p className="text-xs text-text-secondary">
              {dict.mathFormulasDesc}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-bg-secondary p-lg">
            <Code2 className="mb-sm text-accent" size={24} />
            <h3 className="text-sm font-semibold text-text">
              {dict.liveRCode}
            </h3>
            <p className="text-xs text-text-secondary">{dict.liveRCodeDesc}</p>
          </div>
          <div className="rounded-lg border border-border bg-bg-secondary p-lg">
            <Globe2 className="mb-sm text-accent" size={24} />
            <h3 className="text-sm font-semibold text-text">
              {dict.bilingual}
            </h3>
            <p className="text-xs text-text-secondary">{dict.bilingualDesc}</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-text">
          {dict.tableOfContents}
        </h2>
        <ul className="space-y-1">
          {chapters.map((ch) => {
            const title = locale === 'es' && ch.titleEs ? ch.titleEs : ch.title
            return (
              <li key={ch.chapter}>
                <Link
                  href={
                    ch.sections.length > 0
                      ? `/${locale}/${ch.sections[0].slug}`
                      : `/${locale}`
                  }
                  className="text-accent hover:text-accent-hover"
                >
                  {ch.chapter}. {title}
                </Link>
                {ch.sections.length > 0 && (
                  <span className="text-text-secondary">
                    {' '}
                    ({ch.sections.length} {dict.sections})
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    )
  })
}
