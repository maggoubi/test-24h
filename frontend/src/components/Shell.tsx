import * as React from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  Briefcase,
  FileText,
  GraduationCap,
  Users,
  SlidersHorizontal,
  HelpCircle,
  Bell,
  MessageCircle,
  UserCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import logo from '../assets/images/logo.png';
import avatar from '../assets/images/avatar.png';
import bgsidebar from '../assets/images/bg-sidebar.png';

type NavItem = {
  key: string
  label: string
  icon: LucideIcon
  isAccent?: boolean
  children?: { key: string; label: string, icon: LucideIcon }[]
}

const NAV: NavItem[] = [
  { key: 'com', label: 'Gestion commerciale', icon: Briefcase },
  { key: 'adm', label: 'Gestion administrative', icon: FileText },
  { key: 'form', label: 'Gestion des formations', icon: GraduationCap },
  {
    key: 'pp',
    label: 'Parties Prenantes',
    icon: Users,
    children: [
      { key: 'pp-formateurs', label: 'Formateurs', icon: Users },
      { key: 'pp-apprenants', label: 'Apprenants', icon: Users },
      { key: 'pp-entreprises', label: 'Entreprises', icon: Users },
      { key: 'pp-financeurs', label: 'Financeurs', icon: Users },
    ],
  },
  { key: 'mb', label: 'Marque Blanche', icon: SlidersHorizontal, isAccent: true },
]

function TopIcon({ label, children }: React.PropsWithChildren<{ label: string }>) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid h-10 w-5 place-items-center text-[#000000] transition hover:text-[#007AFF]"
    >
      {children}
    </button>
  )
}

export function Shell({
  children,
  sidebarActive = 'pp-formateurs',
}: React.PropsWithChildren<{ sidebarActive?: string }>) {
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <div className="flex min-h-screen gap-4">
      <aside
        className={cn(
          'relative my-6 ml-6 hidden shrink-0 flex-col rounded-[25px] border border-[#e3ecff] bg-no-repeat bg-contain bg-opacity-50 transition-[width] duration-300 lg:flex',
          collapsed ? 'w-[96px] px-4 py-6' : 'w-[250px] px-6 py-6'
        )} style={{ backgroundImage: `url(${bgsidebar})`, backgroundPosition: 'bottom left' }}
      >
        <div className={cn('flex items-center gap-3 pb-6', collapsed && 'justify-center pb-8')}>
          {!collapsed && <div className='logo flex items-center gap-3'><img src={logo} alt="Logo" className='w-[30px] h-auto'/><span className="text-xl font-semibold text-[#7E8CA9]">Formly</span></div>}
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className={cn(
              'ml-auto grid h-8 w-8 place-items-center rounded-full border border-[#dce3f6] text-[#7a88a6] transition hover:bg-white',
              collapsed && 'ml-0'
            )}
            aria-label={collapsed ? 'Ouvrir le menu' : 'Reduire le menu'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className={cn('flex-1 space-y-1 text-[12px]', collapsed && 'space-y-2')}>
          {NAV.map((item) => {
            const Icon = item.icon
            const isActiveTop = sidebarActive === item.key && !item.children

            return (
              <div key={item.key}>
                <div
                  className={cn(
                    'flex items-center gap-3 rounded-xl font-medium transition',
                    collapsed ? 'justify-center px-0 py-2' : 'px-4 py-3',
                    item.isAccent && 'text-[#007AFF] bg-[#eff3ff]',
                    isActiveTop && 'text-[#007AFF]',
                    !item.isAccent && !isActiveTop && 'text-[#7E8CA9]'
                  )}
                >
                  <Icon size={18} />
                  {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                </div>

                {!collapsed && item.children ? (
                  <div className="mt-1 space-y-1 pl-8 text-[13px] font-medium text-[#8c96ab]">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon
                      return (
                        <div
                          key={child.key}
                          className={cn(
                            'rounded-2xl flex items-center gap-3 px-3 py-2 transition text-[12px] hover:text-[#007AFF]',
                            sidebarActive === child.key ? 'text-[#007AFF]' : 'text-inherit'
                          )}
                        >
                          <ChildIcon size={18} />
                          <span className="flex-1 truncate">{child.label}</span>
                        </div>
                      )
                    })}
                  </div>
                ) : null}
              </div>
            )
          })}
        </nav>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col pr-6 pt-6 pb-6">
        <header className="flex items-center justify-end gap-4 pb-6 pr-2">
          <TopIcon label="Aide">
            <HelpCircle size={18} />
          </TopIcon>
          <TopIcon label="Messages">
            <MessageCircle size={18} />
          </TopIcon>
          <TopIcon label="Notifications">
            <Bell size={18} />
          </TopIcon>
          <div className="grid h-10 w-10 place-items-center rounded-full">
            <img src={avatar} alt="Avatar" className='w-[40px] h-auto'/>
          </div>
        </header>

        <main className="flex-1 pr-2">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  )
}
