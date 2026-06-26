import type { ReactNode } from 'react'

interface MathBlockProps {
  children: ReactNode
}

export function MathBlock({ children }: MathBlockProps) {
  return (
    <div className="my-lg overflow-x-auto rounded-md bg-bg-secondary p-lg text-center">
      <div className="text-body">{children}</div>
    </div>
  )
}
