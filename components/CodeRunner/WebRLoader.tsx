'use client'

import { useEffect, useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

type WebRStatus = 'idle' | 'loading' | 'ready' | 'error'

export function WebRLoader({
  status,
  errorMessage,
}: {
  status: WebRStatus
  errorMessage?: string | null
}) {
  const [showLoader, setShowLoader] = useState(false)

  useEffect(() => {
    if (status === 'loading') {
      const timer = setTimeout(() => setShowLoader(true), 500)
      return () => clearTimeout(timer)
    }
    setShowLoader(false)
  }, [status])

  if (!showLoader && status !== 'error') return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg border border-border bg-bg-secondary px-4 py-3 shadow-lg">
      {status === 'loading' && (
        <>
          <Loader2 className="animate-spin text-accent" size={18} />
          <span className="text-sm text-text">
            Loading WebR… This may take a moment.
          </span>
        </>
      )}
      {status === 'ready' && (
        <>
          <CheckCircle2 className="text-green-600" size={18} />
          <span className="text-sm text-text">WebR ready</span>
        </>
      )}
      {status === 'error' && (
        <>
          <AlertCircle className="text-red-600" size={18} />
          <span className="text-sm text-red-700">
            {errorMessage || 'WebR failed to load'}
          </span>
        </>
      )}
    </div>
  )
}
