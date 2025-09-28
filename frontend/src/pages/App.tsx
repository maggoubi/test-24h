import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { endpoints, type Stats, type User } from '@/lib/api'
import { Shell } from '@/components/Shell'
import { Segmented } from '@/components/Segmented'
import { UsersTable } from '@/components/UsersTable'
import { Button } from '@/components/ui/button'
import { GraduationCap, ShieldCheck } from 'lucide-react'

export default function App() {
  const [mode, setMode] = useState<'trainer' | 'admin'>('trainer')
  const modeLabel = mode === 'trainer' ? 'Formateurs' : 'Admins'

  const statsQ = useQuery({
    queryKey: ['stats'],
    queryFn: async () => (await axios.get<Stats>(endpoints.stats)).data,
  })

  const listQ = useQuery({
    queryKey: ['list', mode],
    queryFn: async () => {
      const url = mode === 'trainer' ? endpoints.trainers : endpoints.admins
      const res = await axios.get<{ data: User[] }>(url)
      return res.data.data
    },
  })

  const items = useMemo(() => listQ.data || [], [listQ.data])

  return (
    <Shell sidebarActive="pp-formateurs">
      <section className="flex flex-col gap-6">
        <div className="flex justify-end pr-2">
          <Button
            type="button"
            className="h-11 gap-1 rounded-xl bg-[#007AFF]/10 text-[#007AFF] hover:bg-[#007AFF]/15"
            onClick={() => alert(mode === 'trainer' ? 'Ajouter formateur' : 'Ajouter admin')}
          >
            <span className="text-xl leading-none">+</span>
            <span>Ajouter</span>
            <span className="font-semibold">{modeLabel}</span>
          </Button>
        </div>

        <div className="flex justify-center">
          <Segmented
            items={[
              { key: 'trainer', label: 'Formateur', count: statsQ.data?.trainer ?? 0, icon: GraduationCap },
              { key: 'admin', label: 'Admin', count: statsQ.data?.admin ?? 0, icon: ShieldCheck },
            ]}
            value={mode}
            onChange={(key) => setMode(key as 'trainer' | 'admin')}
          />
        </div>

        <div className="overflow-hidden rounded-[24px] border border-[#d5deef] bg-white shadow">
          <div className="px-6 py-5">
            <h2 className="text-lg font-semibold text-[#1f2f5d]">Liste des {modeLabel}</h2>
          </div>

          {listQ.isLoading ? (
            <div className="p-10 text-center text-sm text-[#6a7aa4]">Chargement...</div>
          ) : (
            <UsersTable rows={items} mode={mode} />
          )}
        </div>
      </section>
    </Shell>
  )
}
