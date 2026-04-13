import { FireIcon, CalendarDotsIcon, WalletIcon } from '@phosphor-icons/react'
import { formatNIS, getDailyBudget, getDaysLeftInMonth, getTotalSpent, getSafeToSpend } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import type { Transaction, UserSettings, UserStreak } from '../../lib/types'

interface HeaderProps {
  transactions: Transaction[]
  settings: UserSettings
  streak?: UserStreak | null
}

export function Header({ transactions, settings, streak }: HeaderProps) {
  const totalSpent = getTotalSpent(transactions)
  const safe = getSafeToSpend(settings.salary_raised, totalSpent, settings.budgets)
  const daily = getDailyBudget(settings.budgets, totalSpent)
  const daysLeft = getDaysLeftInMonth()
  const animatedSafe = useAnimatedNumber(safe)
  const animatedDaily = useAnimatedNumber(daily)

  return (
    <div className="bg-gradient-to-br from-accent to-[#5A4BD4] px-5 pt-14 pb-5 text-white">
      {/* Main number */}
      <div className="text-center mb-4">
        <div className="text-white/60 text-xs mb-1">בטוח להוציא</div>
        <div className="text-4xl font-extrabold tracking-tight" dir="ltr">
          {formatNIS(animatedSafe)}
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-2">
        <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5 text-xs">
          <WalletIcon size={14} weight="fill" className="text-white/70" />
          <span className="font-semibold" dir="ltr">{formatNIS(animatedDaily)}</span>
          <span className="text-white/60">ליום</span>
        </div>

        <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5 text-xs">
          <CalendarDotsIcon size={14} weight="fill" className="text-white/70" />
          <span className="font-semibold">{daysLeft}</span>
          <span className="text-white/60">ימים</span>
        </div>

        {streak && streak.current_streak > 0 && (
          <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1.5 text-xs">
            <FireIcon size={14} weight="fill" className="text-yellow-300" />
            <span className="text-yellow-300 font-semibold">{streak.current_streak}</span>
          </div>
        )}
      </div>
    </div>
  )
}
