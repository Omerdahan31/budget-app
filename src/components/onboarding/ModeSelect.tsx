import { UsersIcon, UserIcon } from '@phosphor-icons/react'
import type { OnboardingMode } from '../../lib/types'

interface ModeSelectProps {
  onSelect: (mode: OnboardingMode) => void
}

export function ModeSelect({ onSelect }: ModeSelectProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-bg">
      <div className="animate-fade-slide text-center mb-10">
        <h2 className="text-2xl font-bold text-text">מי משתמש בברור?</h2>
      </div>

      <div className="w-full max-w-sm space-y-4">
        <button
          onClick={() => onSelect('solo')}
          className="w-full glass-card rounded-[1.5rem] p-6 text-right hover:shadow-lg active:scale-[0.98] transition-all animate-fade-slide stagger-1"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
              <UserIcon size={28} weight="duotone" className="text-accent" />
            </div>
            <div>
              <div className="text-lg font-bold text-text mb-1">אני לבד</div>
              <div className="text-sm text-text2">אנהל את הכסף שלי</div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onSelect('family')}
          className="w-full glass-card rounded-[1.5rem] p-6 text-right hover:shadow-lg active:scale-[0.98] transition-all animate-fade-slide stagger-2"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-accent2/10 flex items-center justify-center shrink-0">
              <UsersIcon size={28} weight="duotone" className="text-accent2" />
            </div>
            <div>
              <div className="text-lg font-bold text-text mb-1">אנחנו ביחד</div>
              <div className="text-sm text-text2">ננהל את הכסף ביחד עם בן/בת הזוג</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}
