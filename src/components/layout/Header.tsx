import { FireIcon, CalendarDotsIcon, WalletIcon, GearSixIcon, UserIcon } from '@phosphor-icons/react'
import { formatNIS, getDailyBudget, getDaysLeftInMonth, getTotalSpent, getSafeToSpend } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import type { Transaction, UserSettings, UserStreak } from '../../lib/types'

interface HeaderProps {
  transactions: Transaction[]
  settings: UserSettings
  streak?: UserStreak | null
  onOpenSettings: () => void
}

export function Header({ transactions, settings, streak, onOpenSettings }: HeaderProps) {
  const totalSpent = getTotalSpent(transactions)
  const safe = getSafeToSpend(settings.salary_raised, totalSpent, settings.budgets, settings.salary_amount)
  const daily = getDailyBudget(settings.budgets, totalSpent)
  const daysLeft = getDaysLeftInMonth()
  const animatedSafe = useAnimatedNumber(safe)
  const animatedDaily = useAnimatedNumber(daily)

  return (
    <div className="pt-2">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 mb-4">
        <h1 className="text-2xl font-black text-text tracking-tight">ברור.</h1>
        <div className="flex items-center gap-3 text-text2">
          <button onClick={onOpenSettings} aria-label="הגדרות" className="hover:text-text transition-colors">
            <GearSixIcon size={24} weight="duotone" />
          </button>
          <button aria-label="פרופיל" className="hover:text-text transition-colors">
            <UserIcon size={24} weight="duotone" />
          </button>
        </div>
      </div>

      <div className="mx-4 mb-6 rounded-[2rem] bg-gradient-to-br from-accent to-accent2 shadow-[0_8px_32px_-8px_rgba(99,102,241,0.4)] px-6 py-6 text-white relative overflow-hidden">
        {/* Soft decorative background glows */}
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/20 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white/10 blur-xl"></div>
        
        <div className="relative z-10 text-sm font-medium mb-3 text-white/90">
          שלום 👋
        </div>

        {/* Main number */}
        <div className="text-center mb-5 relative z-10">
          <div className="text-5xl font-black tracking-tight mb-0.5" dir="ltr">
            {formatNIS(animatedSafe)}
          </div>
          <div className="text-white/80 text-sm font-medium">נשאר עד סוף החודש</div>
        </div>

        {/* Month progress */}
        <div className="relative z-10 w-full mb-6 relative">
          <div className="w-full bg-black/10 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-white/90 h-full rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${Math.min(100, Math.max(0, ((30 - daysLeft) / 30) * 100))}%` }} 
            />
          </div>
        </div>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-2.5 relative z-10 w-full">
        <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-2xl px-4 py-2 text-xs border border-white/10 shadow-sm">
          <WalletIcon size={16} weight="duotone" className="text-white/90" />
          <span className="font-bold text-sm" dir="ltr">{formatNIS(animatedDaily)}</span>
          <span className="text-white/80">ליום</span>
        </div>

        <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-2xl px-4 py-2 text-xs border border-white/10 shadow-sm">
          <CalendarDotsIcon size={16} weight="duotone" className="text-white/90" />
          <span className="font-bold text-sm">{daysLeft}</span>
          <span className="text-white/80">ימים</span>
        </div>

        {streak && streak.current_streak > 0 && (
          <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-2xl px-4 py-2 text-xs border border-white/10 shadow-sm">
            <FireIcon size={16} weight="duotone" className="text-yellow-300" />
            <span className="text-yellow-300 font-bold text-sm">{streak.current_streak}</span>
          </div>
        )}
      </div>
    </div>
    </div>
  )
}
