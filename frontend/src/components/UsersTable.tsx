import { Badge } from '@/components/ui/badge'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import type { User } from '@/lib/api'
import { cn } from '@/lib/utils'

function InitialBadge({ value }: { value: string }) {
  const letter = (value || '?').trim().charAt(0).toUpperCase() || '?'
  return (
    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e8efff] text-sm font-semibold text-[#007AFF]">
      {letter}
    </span>
  )
}

type IconButtonProps = React.PropsWithChildren<{ tone?: 'primary' | 'danger' | 'muted'; className?: string }>

function IconButton({ children, tone = 'primary', className }: IconButtonProps) {
  const toneClass = tone === 'muted'
    ? 'bg-transparent border border-[#8c96ab] text-[#8c96ab]'
    : tone === 'danger'
      ? 'bg-[#FEE3E2] border border-[#e3536d] text-[#e3536d]'
      : 'bg-[#E5F3FF] border border-[#007AFF] text-[#007AFF]'

  return (
    <button
      type="button"
      className={cn(
        'grid h-9 w-9 place-items-center rounded-full transition-colors',
        toneClass,
        className
      )}
    >
      {children}
    </button>
  )
}

export function UsersTable({ rows, mode }: { rows: User[]; mode: 'trainer' | 'admin' }) {
  const columns = 'lg:grid-cols-[38px_40px_1.1fr_1.1fr_1.8fr_1.3fr_1.2fr_1.15fr_120px]'

  return (
    <div className="w-full">
      <div className="space-y-2 px-4 py-4 sm:px-6 sm:py-5">
        <div
          className={cn(
            'grid gap-4 px-4 sm:px-5 lg:items-center text-xs text-[#19294A]',
            columns
          )}
        >
          <div />
          <div />
          <div>Nom</div>
          <div>Prénom</div>
          <div>Email</div>
          <div>Téléphone</div>
          <div>{mode === 'trainer' ? 'Formations assignées' : 'Rôle'}</div>
          <div>Date d&apos;inscription</div>
          <div />
        </div>
        
        {rows.map((user) => {
          const initial = user.first_name || user.last_name

          return (
            <div
              key={user.id}
              className="rounded-2xl border-2 border-[#ccd5e6] bg-white px-4 py-3 sm:px-5 sm:py-4"
            >
              <div className={cn('grid gap-4 lg:items-center text-sm text-[#5C677E]', columns)}>
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    className="h-4 w-4 cursor-pointer appearance-none rounded-md border border-[#cbd4e6] bg-white transition checked:border-[#007AFF] checked:bg-[#007AFF]"
                  />
                </div>

                <div className="flex items-center justify-center lg:justify-start">
                  <InitialBadge value={initial} />
                </div>

                <div className="font-semibold">{user.last_name}</div>
                <div>{user.first_name}</div>
                <div className="truncate">{user.email}</div>
                <div>{user.phone}</div>

                <div>
                  {mode === 'trainer' ? (
                    <Badge>
                      {user.assigned_trainings ?? 0} Formation
                      {(user.assigned_trainings ?? 0) > 1 ? 's' : ''}
                    </Badge>
                  ) : (
                    <Badge>{user.role_label || 'Rôle'}</Badge>
                  )}
                </div>

                <div>
                  {new Date(user.joined_at).toLocaleDateString('fr-FR')}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <IconButton tone="primary">
                    <Pencil size={16} />
                  </IconButton>
                  <IconButton tone="danger">
                    <Trash2 size={16} />
                  </IconButton>
                  <IconButton tone="muted">
                    <Eye size={16} />
                  </IconButton>
                </div>
              </div>
            </div>
          )
        })}

        {rows.length === 0 && (
          <div className="rounded-2xl border-2 border-dashed border-[#ccd5e6] bg-[#f6f8fc] px-6 py-10 text-center text-sm text-[#607097]">
            Aucun résultat pour le moment.
          </div>
        )}
      </div>
    </div>
  )
}
