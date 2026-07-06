import { Pencil } from 'lucide-react'
import type { ReactNode } from 'react'

interface PracticeProps {
  children: ReactNode
}

export function Practice({ children }: PracticeProps) {
  return (
    <div className="my-lg rounded-r-lg border-l-4 border-purple-500 bg-purple-500/5 p-lg">
      <div className="mb-sm flex items-center gap-sm font-semibold text-purple-600 dark:text-purple-400">
        <Pencil size={18} />
        <span>Practice</span>
      </div>
      <div className="text-body text-text">{children}</div>
    </div>
  )
}
