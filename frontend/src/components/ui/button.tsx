import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost'
  size?: 'sm' | 'md'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'solid', size = 'md', ...props }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007AFF] disabled:pointer-events-none disabled:opacity-60'
    const variants = {
      solid: 'bg-[#eff3ff] border border-[#007AFF] text-white hover:bg-[#2555cf]',
      outline: 'border border-[#007AFF] bg-white text-[#007AFF] hover:bg-[#f1f5ff]',
      ghost: 'text-[#007AFF] hover:bg-[#f1f5ff]'
    } as const
    const sizes = { sm: 'h-8 px-4', md: 'h-10 px-6' } as const

    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
    )
  }
)
Button.displayName = 'Button'
