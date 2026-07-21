'use client'

import { useState, useCallback } from 'react'
import { ClipboardList, Eye, EyeOff, BookOpen } from 'lucide-react'
import { CodeRunner } from '@/components/CodeRunner/CodeRunner'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface HomeworkProps {
  id: string
  title?: string
  titleEs?: string
  prompt?: string
  promptEs?: string
  starterCode?: string
  solutionCode?: string
  locale?: Locale
  children?: React.ReactNode
}

export function Homework({
  id,
  title,
  titleEs,
  prompt,
  promptEs,
  starterCode,
  solutionCode,
  locale = 'en',
  children,
}: HomeworkProps) {
  const [showSolution, setShowSolution] = useState(false)
  const dict = getDictionary(locale)
  const displayTitle = locale === 'es' && titleEs ? titleEs : title
  const displayPrompt = locale === 'es' && promptEs ? promptEs : prompt

  return (
    <div className="my-lg overflow-hidden rounded-lg border-l-4 border-blue-500 bg-blue-500/5 p-lg">
      <div className="mb-md flex items-center gap-sm">
        <ClipboardList size={20} className="text-blue-600 dark:text-blue-400" />
        <div>
          <div className="font-semibold text-blue-600 dark:text-blue-400">
            {dict.homework} {id}
          </div>
          {displayTitle && (
            <div className="text-sm text-text">{displayTitle}</div>
          )}
        </div>
      </div>

      {(children || displayPrompt) && (
        <div className="mb-md text-body text-text">
          {children || displayPrompt}
        </div>
      )}

      {starterCode && (
        <CodeRunner code={starterCode} caption={dict.yourSolution} />
      )}

      {solutionCode && (
        <div className="mt-md">
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="hover:bg-bg-secondary/80 flex items-center gap-sm rounded-md border border-border bg-bg-secondary px-md py-sm text-sm font-medium text-text-secondary transition-colors hover:text-text"
          >
            {showSolution ? (
              <>
                <EyeOff size={14} />
                <span>{dict.hideSolution}</span>
              </>
            ) : (
              <>
                <Eye size={14} />
                <span>{dict.showSolution}</span>
              </>
            )}
          </button>

          {showSolution && (
            <div className="mt-md">
              <div className="mb-sm flex items-center gap-sm text-xs font-medium text-text-secondary">
                <BookOpen size={12} />
                <span>Solution</span>
              </div>
              <CodeRunner code={solutionCode} caption="Reference solution" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
