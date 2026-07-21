'use client'

import { useState, useCallback } from 'react'
import { Database, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { useWebR } from '@/lib/hooks/useWebR'
import { getDatasetByName } from '@/lib/content/datasets'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface LoadDataProps {
  name: string
  locale?: Locale
}

export function LoadData({ name, locale = 'en' }: LoadDataProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>(
    'idle'
  )
  const { loadDataset } = useWebR()
  const dict = getDictionary(locale)
  const info = getDatasetByName(name)

  const handleLoad = useCallback(async () => {
    setStatus('loading')
    const { error } = await loadDataset(name)
    setStatus(error ? 'error' : 'loaded')
  }, [name, loadDataset])

  const description = locale === 'es' ? info?.descriptionEs : info?.description

  return (
    <div className="my-md flex items-center gap-md rounded-lg border border-border bg-bg-secondary px-md py-sm">
      <Database size={18} className="shrink-0 text-text-secondary" />
      <div className="flex-1">
        <div className="text-sm font-medium text-text">{name}</div>
        <div className="text-xs text-text-secondary">{description}</div>
      </div>
      {status === 'idle' && (
        <button
          onClick={handleLoad}
          className="flex min-h-[36px] items-center gap-1.5 rounded-md bg-accent px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <Database size={12} />
          <span>{dict.run}</span>
        </button>
      )}
      {status === 'loading' && (
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <Loader2 className="animate-spin" size={14} />
          <span>{dict.running}</span>
        </div>
      )}
      {status === 'loaded' && (
        <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
          <CheckCircle2 size={14} />
          <span>{name} loaded</span>
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
          <AlertCircle size={14} />
          <span>Error</span>
        </div>
      )}
    </div>
  )
}
