import { type ReactNode } from 'react'
import {
  HouseIcon,
  ChartBarIcon,
  PlusIcon,
  UsersIcon,
  PiggyBankIcon
} from '@phosphor-icons/react'
import type { TabKey } from '../../lib/types'

// Extending TabKey for the new structure
export type AppTabKey = 'home' | 'spending' | 'add' | 'together' | 'wealth' | 'settings'

interface TabBarProps {
  active: AppTabKey | TabKey
  onChange: (tab: AppTabKey) => void
}

const TABS: { key: AppTabKey; label: string; icon: ReactNode }[] = [
  { key: 'home', label: 'בית', icon: <HouseIcon size={24} weight="duotone" /> },
  { key: 'spending', label: 'הוצאות', icon: <ChartBarIcon size={24} weight="duotone" /> },
  { key: 'add', label: 'הוספה', icon: <PlusIcon size={24} weight="bold" className="text-white" /> }, // Center tab
  { key: 'together', label: 'ביחד', icon: <UsersIcon size={24} weight="duotone" /> },
  { key: 'wealth', label: 'עושר', icon: <PiggyBankIcon size={24} weight="duotone" /> },
]

export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <>
      {/* Spacer to prevent content from hiding behind the fixed tab bar */}
      <div className="h-[76px] w-full shrink-0" />
      
      <nav 
        className="fixed bottom-0 left-0 right-0 z-[100] max-w-2xl mx-auto
                   bg-white/90 backdrop-blur-xl border-t border-slate-200/40
                   pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-center justify-around h-[64px] px-1">
          {TABS.map((tab) => {
            const isActive = active === tab.key
            const isAddButton = tab.key === 'add'

            if (isAddButton) {
              return (
                <button
                  key={tab.key}
                  onClick={() => onChange(tab.key)}
                  className="relative -top-4 flex flex-col items-center justify-center
                             w-[52px] h-[52px] rounded-full bg-gradient-to-br from-accent to-accent2
                             shadow-[0_8px_16px_-4px_rgba(99,102,241,0.4)] transition-transform active:scale-90"
                  aria-label={tab.label}
                >
                  {tab.icon}
                </button>
              )
            }

            return (
              <button
                key={tab.key}
                onClick={() => onChange(tab.key)}
                className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-all
                  ${isActive ? 'text-accent scale-105' : 'text-text3 hover:text-text2'}`}
              >
                <span>{tab.icon}</span>
                <span className="text-[10px] font-medium leading-none">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
