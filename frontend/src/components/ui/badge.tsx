import * as React from 'react'
import { cn } from '@/lib/utils'

export function Badge({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-[#cfe0ff] bg-[#e9f2ff] px-3 py-1 text-xs font-medium text-[#007AFF]',
        className
      )}
    >
      {children}
    </span>
  )
}
