import { Lightbulb } from 'lucide-react'
import type { RethinkingProps } from '@/types'

export function Rethinking({ children }: RethinkingProps) {
  return (
    <div className="my-lg rounded-r-lg border-l-4 border-accent bg-accent/5 p-lg">
      <div className="mb-sm flex items-center gap-sm font-semibold text-accent">
        <Lightbulb size={18} />
        <span>Rethinking</span>
      </div>
      <div className="text-body text-text">{children}</div>
    </div>
  )
}
