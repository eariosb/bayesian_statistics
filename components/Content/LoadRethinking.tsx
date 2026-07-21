'use client'

import { useState, useCallback } from 'react'
import { Package, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { useWebR } from '@/lib/hooks/useWebR'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface LoadRethinkingProps {
  locale?: Locale
}

export function LoadRethinking({ locale = 'en' }: LoadRethinkingProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(
    'idle'
  )
  const { loadRethinking } = useWebR()
  const dict = getDictionary(locale)

  const handleLoad = useCallback(async () => {
    setStatus('loading')
    const { error } = await loadRethinking()
    setStatus(error ? 'error' : 'ready')
  }, [loadRethinking])

  return (
    <div className="my-md flex items-center gap-md rounded-lg border border-border bg-bg-secondary px-md py-sm">
      <Package size={18} className="shrink-0 text-text-secondary" />
      <div className="flex-1">
        <div className="text-sm font-medium text-text">
          rethinking{' '}
          <span className="text-xs font-normal text-text-secondary">
            (slim)
          </span>
        </div>
        <div className="text-xs text-text-secondary">
          {locale === 'es'
            ? 'Paquete de McElreath: quap(), precis(), postcheck()'
            : "McElreath's package: quap(), precis(), postcheck()"}
        </div>
      </div>
      {status === 'idle' && (
        <button
          onClick={handleLoad}
          className="flex min-h-[36px] items-center gap-1.5 rounded-md bg-accent px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <Package size={12} />
          <span>{dict.run}</span>
        </button>
      )}
      {status === 'loading' && (
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <Loader2 className="animate-spin" size={14} />
          <span>{dict.running}</span>
        </div>
      )}
      {status === 'ready' && (
        <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
          <CheckCircle2 size={14} />
          <span>rethinking loaded</span>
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
