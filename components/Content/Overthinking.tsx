import { Brain } from 'lucide-react'
import type { OverthinkingProps } from '@/types'

export function Overthinking({ children }: OverthinkingProps) {
  return (
    <details className="my-lg rounded-r-lg border-l-4 border-text-secondary bg-bg-secondary p-lg">
      <summary className="flex cursor-pointer items-center gap-sm font-semibold text-text-secondary">
        <Brain size={18} />
        <span>Overthinking</span>
      </summary>
      <div className="mt-md text-small text-text-secondary">{children}</div>
    </details>
  )
}
