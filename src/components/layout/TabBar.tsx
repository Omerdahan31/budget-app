import { useState, useEffect, type ReactNode } from 'react'
import {
  ChartBarIcon, PlusCircleIcon, ClockCounterClockwiseIcon, CoinIcon, GearSixIcon, FireIcon,
} from '@phosphor-icons/react'
import type { TabKey, UserStreak } from '../../lib/types'

interface DrawerMenuProps {
  active: TabKey
  onChange: (tab: TabKey) => void
  streak?: UserStreak | null
  onSignOut: () => void
}

const MENU_ITEMS: { key: TabKey; label: string; icon: ReactNode }[] = [
  { key: 'dashboard', label: 'תקציב', icon: <ChartBarIcon size={20} weight="duotone" /> },
  { key: 'add', label: 'הוצאה חדשה', icon: <PlusCircleIcon size={20} weight="duotone" /> },
  { key: 'history', label: 'היסטוריה', icon: <ClockCounterClockwiseIcon size={20} weight="duotone" /> },
  { key: 'debts', label: 'חובות', icon: <CoinIcon size={20} weight="duotone" /> },
  { key: 'settings', label: 'הגדרות', icon: <GearSixIcon size={20} weight="duotone" /> },
]

export function DrawerMenu({ active, onChange, streak, onSignOut }: DrawerMenuProps) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)

  function handleClose() {
    setClosing(true)
    setTimeout(() => {
      setOpen(false)
      setClosing(false)
    }, 200)
  }

  function handleSelect(key: TabKey) {
    onChange(key)
    handleClose()
  }

  // Close on escape
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* Hamburger button - fixed top right */}
      <button
        onClick={() => setOpen(true)}
        aria-label="תפריט"
        className="fixed top-3 right-3 z-[200] w-10 h-10 flex items-center justify-center
          bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-border
          active:scale-95 transition-transform"
      >
        <svg className="w-5 h-5 text-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      {/* Drawer overlay + panel */}
      {open && (
        <div className="fixed inset-0 z-[300]">
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/30 ${closing ? 'opacity-0' : 'animate-fade-in'}`}
            style={{ transition: 'opacity 0.2s' }}
            onClick={handleClose}
          />

          {/* Drawer panel */}
          <div
            className={`absolute top-0 right-0 bottom-0 w-72 bg-card shadow-2xl
              ${closing ? 'animate-drawer-out' : 'animate-drawer-in'}`}
          >
            {/* Header */}
            <div className="bg-accent p-5 pt-12 pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <img src="/logo/favicon.svg" alt="לוגו" className="w-9 h-9 rounded-lg" />
                    <h2 className="text-white font-bold text-lg">ניהול תקציב</h2>
                  </div>
                  {streak && streak.current_streak > 0 && (
                    <div className="text-white/80 text-xs mt-1 flex items-center gap-1">
                      <FireIcon size={12} weight="fill" className="text-yellow-300" /> {streak.current_streak} ימים ברצף
                    </div>
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-white"
                  aria-label="סגור תפריט"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Menu items */}
            <nav className="py-2">
              {MENU_ITEMS.map((item) => {
                const isActive = active === item.key
                return (
                  <button
                    key={item.key}
                    onClick={() => handleSelect(item.key)}
                    className={`w-full flex items-center gap-3 px-5 py-3 text-sm transition-colors
                      ${isActive
                        ? 'bg-accent/10 text-accent font-semibold border-r-3 border-accent'
                        : 'text-text hover:bg-card2'
                      }`}
                  >
                    <span className="w-7 text-center">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
              <button
                onClick={onSignOut}
                className="w-full flex items-center gap-3 px-2 py-2 text-sm text-danger hover:bg-danger-soft rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                </svg>
                <span>התנתק</span>
              </button>
              <div className="text-[10px] text-text3 text-center mt-2">v3.0</div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
