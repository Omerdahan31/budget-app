import { FireIcon, TrophyIcon } from '@phosphor-icons/react'

interface StreakBarProps {
  currentStreak: number
  longestStreak: number
}

export function StreakBar({ currentStreak, longestStreak }: StreakBarProps) {
  if (currentStreak === 0 && longestStreak === 0) return null

  return (
    <div
      role="status"
      aria-label={`${currentStreak} ימים ברצף`}
      className={`flex items-center justify-center gap-5 py-2.5 px-4 text-sm
        ${currentStreak > 0
          ? 'bg-gradient-to-l from-accent/10 to-gold/10'
          : 'bg-card2'
        }`}
    >
      <div className="flex items-center gap-1.5">
        <FireIcon size={18} weight="fill" className="text-gold" />
        <span className="font-bold text-gold">{currentStreak}</span>
        <span className="text-text2 text-xs">ימים ברצף</span>
      </div>

      {longestStreak > currentStreak && (
        <div className="flex items-center gap-1.5 text-text3 text-xs">
          <TrophyIcon size={14} weight="fill" />
          <span>שיא: {longestStreak}</span>
        </div>
      )}
    </div>
  )
}
