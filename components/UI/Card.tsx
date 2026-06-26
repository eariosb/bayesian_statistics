import { cn } from '@/lib/utils/cn'
import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function Card({ className, title, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-bg p-lg shadow-soft',
        className
      )}
      {...props}
    >
      {title && (
        <h3 className="mb-md text-lg font-semibold text-text">{title}</h3>
      )}
      {children}
    </div>
  )
}
