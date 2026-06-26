'use client'

import { useState } from 'react'
import { Play, ChevronDown, ChevronRight, AlertCircle } from 'lucide-react'
import { Spinner } from '@/components/UI/Spinner'
import { cn } from '@/lib/utils/cn'
import type { CodeRunnerProps } from '@/types'

export function CodeRunner({ code, caption }: CodeRunnerProps) {
  const [expanded, setExpanded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [output, setOutput] = useState('')
  const [image, setImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hasRun, setHasRun] = useState(false)

  const runCode = async () => {
    setLoading(true)
    setOutput('')
    setImage(null)
    setError(null)

    try {
      const { WebR } = await import('webr')
      const webr = new WebR()
      await webr.init()

      const result = (await webr.evalR(
        `capture.output({
          tmp_png <- tempfile(fileext = ".png")
          png(tmp_png, width = 600, height = 400)
          ${code}
          dev.off()
          if (file.exists(tmp_png)) {
            library(base64enc)
            base64encode(tmp_png)
          } else {
            ""
          }
        })`
      )) as unknown

      const resultStr = String(result)
      const lines = resultStr.split('\n')
      const base64Match = lines.find((l) => /^[A-Za-z0-9+/=]{100,}$/.test(l))

      setOutput(resultStr)
      if (base64Match) {
        setImage(`data:image/png;base64,${base64Match}`)
      }
      setHasRun(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error executing code')
      setHasRun(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-border shadow-soft">
      <div className="flex items-center justify-between bg-bg-secondary px-md py-sm">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex min-h-[36px] items-center gap-1 text-sm font-medium text-text-secondary hover:text-text"
          aria-expanded={expanded}
        >
          {expanded ? (
            <ChevronDown size={14} />
          ) : (
            <ChevronRight size={14} />
          )}
          <span>{caption || 'R Code'}</span>
        </button>
        <button
          onClick={runCode}
          disabled={loading}
          className={cn(
            'flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium',
            'bg-accent text-white hover:bg-accent-hover',
            'disabled:opacity-50',
            'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
          )}
        >
          {loading ? (
            <>
              <Spinner size={12} />
              <span>Running…</span>
            </>
          ) : (
            <>
              <Play size={12} />
              <span>Run</span>
            </>
          )}
        </button>
      </div>

      {expanded && (
        <pre className="overflow-x-auto bg-code-bg p-md">
          <code className="text-sm text-code-text">{code}</code>
        </pre>
      )}

      {error && (
        <div className="flex items-start gap-sm border-t border-border bg-red-50 p-md dark:bg-red-950/20">
          <AlertCircle
            size={16}
            className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
          />
          <div className="text-sm text-red-800 dark:text-red-200">
            <strong>Error:</strong> {error}
          </div>
        </div>
      )}

      {output && (
        <div className="max-h-60 overflow-auto border-t border-border bg-bg-secondary p-md">
          <pre className="whitespace-pre-wrap text-sm text-text">{output}</pre>
        </div>
      )}

      {image && (
        <div className="flex justify-center border-t border-border bg-bg p-md">
          <img
            src={image}
            alt="R plot output"
            className="h-auto max-w-full"
          />
        </div>
      )}

      {!hasRun && !loading && !expanded && (
        <div className="px-md py-sm text-xs text-text-secondary">
          Click to expand and run the code
        </div>
      )}
    </div>
  )
}
