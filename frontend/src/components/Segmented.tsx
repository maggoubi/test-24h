import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type SegmentItem = {
  key: string
  label: string
  count: number
  icon?: LucideIcon
}

type SegmentedProps = {
  items: SegmentItem[]
  value: string
  onChange: (key: string) => void
  className?: string
}

export function Segmented({ items, value, onChange, className }: SegmentedProps) {
  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      {items.map((item) => {
        const active = value === item.key
        const Icon = item.icon
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChange(item.key)}
            className={cn(
              'flex items-center gap-3 rounded-full border px-6 py-2 text-sm font-medium transition-colors',
              active
                ? 'border-[#007AFF] bg-[#eff3ff] text-[#007AFF]'
                : 'border-[#d7e2fb] bg-white text-[#6a7aa4] hover:text-[#007AFF]'
            )}
            aria-pressed={active}
          >
            <span>{item.label}</span>
            <span
              className={cn(
                'inline-flex items-center px-2 -mr-4 z-10 rounded-full text-xs font-semibold text-[#ffffff] bg-[#6a7aa4]',
                active && 'bg-[#007AFF]'
              )}
            >
              {item.count}
            </span>
            {Icon ? (
              <span
                className={cn(
                  'grid h-[40px] w-[40px] place-items-center rounded-full border border-[#d7e2fb] bg-white text-[#6a7aa4] transition-colors',
                  active && 'border-[#007AFF] bg-[#007AFF0d] text-[#1f4adb]'
                )}
              >
                <Icon size={16} />
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
