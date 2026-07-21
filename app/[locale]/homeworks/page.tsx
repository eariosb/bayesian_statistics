import { homeworks } from '@/lib/content/homeworks'
import { getDictionary } from '@/lib/i18n/dictionaries'
import type { Locale } from '@/types'

export default async function HomeworksPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const loc = (locale === 'es' ? 'es' : 'en') as Locale
  const dict = getDictionary(loc)
  const trackA = homeworks.filter((h) => h.track === 'A')
  const trackB = homeworks.filter((h) => h.track === 'B')

  return (
    <div className="mx-auto max-w-content px-md py-xl">
      <h1 className="mb-xl text-3xl font-bold text-text">{dict.homeworks}</h1>

      <section className="mb-2xl">
        <h2 className="mb-lg text-xl font-semibold text-text">
          {dict.trackA}{' '}
          <span className="text-sm font-normal text-text-secondary">
            — {dict.trackADesc}
          </span>
        </h2>
        <div className="grid gap-md sm:grid-cols-2">
          {trackA.map((hw) => {
            const title = loc === 'es' ? hw.titleEs : hw.title
            const desc = loc === 'es' ? hw.descriptionEs : hw.description
            return (
              <div
                key={hw.id}
                className="rounded-lg border border-border bg-bg-secondary p-lg shadow-soft"
              >
                <div className="mb-sm flex items-center gap-sm">
                  <span className="rounded bg-blue-500/10 px-2 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                    {hw.id}
                  </span>
                  <span className="text-xs text-text-secondary">
                    Week {hw.week}
                  </span>
                </div>
                <h3 className="mb-sm text-sm font-semibold text-text">
                  {title}
                </h3>
                <p className="text-xs text-text-secondary">{desc}</p>
                {hw.hasSolution && (
                  <span className="mt-sm inline-block text-xs text-green-600 dark:text-green-400">
                    ✓ Solution available
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="mb-2xl">
        <h2 className="mb-lg text-xl font-semibold text-text">
          {dict.trackB}{' '}
          <span className="text-sm font-normal text-text-secondary">
            — {dict.trackBDesc}
          </span>
        </h2>
        <div className="grid gap-md sm:grid-cols-2">
          {trackB.map((hw) => {
            const title = loc === 'es' ? hw.titleEs : hw.title
            const desc = loc === 'es' ? hw.descriptionEs : hw.description
            return (
              <div
                key={hw.id}
                className="rounded-lg border border-border bg-bg-secondary p-lg shadow-soft"
              >
                <div className="mb-sm flex items-center gap-sm">
                  <span className="rounded bg-purple-500/10 px-2 py-0.5 text-xs font-bold text-purple-600 dark:text-purple-400">
                    {hw.id}
                  </span>
                  <span className="text-xs text-text-secondary">
                    Week {hw.week}
                  </span>
                </div>
                <h3 className="mb-sm text-sm font-semibold text-text">
                  {title}
                </h3>
                <p className="text-xs text-text-secondary">{desc}</p>
                {hw.hasSolution && (
                  <span className="mt-sm inline-block text-xs text-green-600 dark:text-green-400">
                    ✓ Solution available
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
