'use client'

import { useState, useCallback } from 'react'
import {
  Play,
  ChevronDown,
  ChevronRight,
  AlertCircle,
  RotateCcw,
} from 'lucide-react'
import { Spinner } from '@/components/UI/Spinner'
import { cn } from '@/lib/utils/cn'
import { useWebR } from '@/lib/hooks/useWebR'
import { WebRLoader } from '@/components/CodeRunner/WebRLoader'
import type { CodeRunnerProps } from '@/types'

export function CodeRunner({ code, caption }: CodeRunnerProps) {
  const [expanded, setExpanded] = useState(true)
  const [output, setOutput] = useState('')
  const [image, setImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hasRun, setHasRun] = useState(false)
  const { evalR, isLoading, isReady, error: webRError } = useWebR()

  const runCode = useCallback(async () => {
    setOutput('')
    setImage(null)
    setError(null)
    setHasRun(false)

    const wrappedCode = `
      tmp_png <- tempfile(fileext = ".png")
      png(tmp_png, width = 600, height = 400)
      result_text <- capture.output(
        tryCatch({
          ${code}
        }, error = function(e) cat("Error:", e$message, "\\n"))
      )
      dev.off()
      img_data <- ""
      if (file.exists(tmp_png) && file.info(tmp_png)$size > 0) {
        if (requireNamespace("base64enc", quietly = TRUE)) {
          img_data <- paste(base64enc::base64encode(tmp_png), collapse = "")
        } else {
          # fallback: read binary and encode with base64 in pure R
          con <- file(tmp_png, "rb")
          raw_bytes <- readBin(con, "raw", n = file.info(tmp_png)$size)
          close(con)
          b64_chars <- "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
          padding <- (3 - length(raw_bytes) %% 3) %% 3
          if (padding > 0) raw_bytes <- c(raw_bytes, raw(0L)[1:padding])
          bytes <- as.integer(raw_bytes)
          triplets <- matrix(bytes, ncol = 3, byrow = TRUE)
          idx <- bitwShiftL(bitwAnd(triplets[,1], 255), 16) + bitwShiftL(bitwAnd(triplets[,2], 255), 8) + bitwAnd(triplets[,3], 255)
          chars <- sapply(idx, function(i) {
            paste0(
              substr(b64_chars, bitwShiftR(i, 18) + 1, bitwShiftR(i, 18) + 1),
              substr(b64_chars, bitwAnd(bitwShiftR(i, 12), 63) + 1, bitwAnd(bitwShiftR(i, 12), 63) + 1),
              substr(b64_chars, bitwAnd(bitwShiftR(i, 6), 63) + 1, bitwAnd(bitwShiftR(i, 6), 63) + 1),
              substr(b64_chars, bitwAnd(i, 63) + 1, bitwAnd(i, 63) + 1)
            )
          })
          img_data <- paste(chars, collapse = "")
          if (padding > 0) img_data <- substr(img_data, 1, nchar(img_data) - padding)
        }
      }
      list(result_text, img_data)
    `

    const { output: result, error: err } = await evalR(wrappedCode)

    if (err) {
      setError(err)
      setHasRun(true)
      return
    }

    const lines = result.split('\n')
    const base64Match = lines.find((l) => /^[A-Za-z0-9+/=]{100,}$/.test(l))

    const textOutput = lines
      .filter((l) => !/^[A-Za-z0-9+/=]{100,}$/.test(l))
      .join('\n')
      .trim()

    setOutput(textOutput || 'Code executed (no output)')
    if (base64Match) {
      setImage(`data:image/png;base64,${base64Match}`)
    }
    setHasRun(true)
  }, [code, evalR])

  const reset = useCallback(() => {
    setOutput('')
    setImage(null)
    setError(null)
    setHasRun(false)
  }, [])

  let webRStatus: 'idle' | 'loading' | 'ready' | 'error' = 'idle'
  if (isLoading) webRStatus = 'loading'
  else if (webRError) webRStatus = 'error'
  else if (isReady) webRStatus = 'ready'

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-border shadow-soft">
      <WebRLoader status={webRStatus} errorMessage={webRError ?? undefined} />
      <div className="flex items-center justify-between bg-bg-secondary px-md py-sm">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex min-h-[36px] items-center gap-1 text-sm font-medium text-text-secondary hover:text-text"
          aria-expanded={expanded}
        >
          {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          <span>{caption || 'R Code'}</span>
        </button>
        <div className="flex items-center gap-sm">
          {hasRun && (
            <button
              onClick={reset}
              className="flex min-h-[36px] items-center gap-1 rounded-md px-2 py-1 text-xs text-text-secondary hover:text-text"
              aria-label="Reset output"
            >
              <RotateCcw size={12} />
            </button>
          )}
          <button
            onClick={runCode}
            disabled={isLoading}
            className={cn(
              'flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium',
              'bg-accent text-white hover:bg-accent-hover',
              'disabled:opacity-50',
              'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
            )}
          >
            {isLoading ? (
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
          <img src={image} alt="R plot output" className="h-auto max-w-full" />
        </div>
      )}

      {!hasRun && !isLoading && !output && (
        <div className="px-md py-sm text-xs text-text-secondary">
          Click <strong>Run</strong> to execute this code in your browser with
          WebR
        </div>
      )}
    </div>
  )
}
