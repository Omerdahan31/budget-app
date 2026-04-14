import { useState } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import type { SoloIntent } from '../../../lib/types'

interface SoloProfileProps {
  intent: SoloIntent | null
  onSubmit: (data: { salary: number; goalType?: string; goalAmount?: number }) => void
  onBack: () => void
}

const GOAL_OPTIONS = [
  { key: 'vacation', emoji: '🏖', label: 'חופשה' },
  { key: 'car', emoji: '🚗', label: 'רכב' },
  { key: 'cushion', emoji: '💰', label: 'כרית ביטחון' },
  { key: 'apartment', emoji: '🏠', label: 'דירה' },
  { key: 'travel', emoji: '✈️', label: 'טיול' },
  { key: 'other', emoji: '✏️', label: 'אחר' },
]

export function SoloProfile({ intent, onSubmit, onBack }: SoloProfileProps) {
  const [salary, setSalary] = useState('')
  const [goalType, setGoalType] = useState<string>('')
  const [goalAmount, setGoalAmount] = useState('')

  const showGoal = intent === 'save_big'
  const canSubmit = salary && Number(salary) > 0 && (!showGoal || (goalType && goalAmount && Number(goalAmount) > 0))

  function handleSubmit() {
    if (!canSubmit) return
    onSubmit({
      salary: Number(salary),
      goalType: showGoal ? goalType : undefined,
      goalAmount: showGoal && goalAmount ? Number(goalAmount) : undefined,
    })
  }

  return (
    <div className="min-h-screen flex flex-col px-6 pt-12 bg-bg">
      <button onClick={onBack} className="flex items-center gap-1 text-text2 text-sm mb-8 self-start">
        <ArrowLeftIcon size={16} /> חזרה
      </button>

      <div className="animate-fade-slide">
        <h2 className="text-xl font-bold text-text mb-1">דבר אחד אחרון —</h2>
        <p className="text-base text-text2 mb-8">כמה נכנס בחודש? (נטו)</p>

        <div className="glass-card rounded-2xl p-4 mb-2">
          <input
            type="number"
            inputMode="numeric"
            placeholder="₪"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="w-full text-2xl font-bold text-text bg-transparent outline-none text-center"
            dir="ltr"
            autoFocus
          />
        </div>
        <p className="text-xs text-text3 text-center mb-8">אפשר גם בערך ↻</p>

        {showGoal && (
          <div className="animate-fade-slide">
            <p className="font-semibold text-text mb-3">מה היעד?</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {GOAL_OPTIONS.map((g) => (
                <button
                  key={g.key}
                  onClick={() => setGoalType(g.key)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    goalType === g.key
                      ? 'bg-accent text-white shadow-md'
                      : 'glass-card text-text2 hover:bg-card2'
                  }`}
                >
                  {g.emoji} {g.label}
                </button>
              ))}
            </div>

            <p className="font-semibold text-text mb-3">כמה צריך?</p>
            <div className="glass-card rounded-2xl p-4 mb-2">
              <input
                type="number"
                inputMode="numeric"
                placeholder="₪"
                value={goalAmount}
                onChange={(e) => setGoalAmount(e.target.value)}
                className="w-full text-xl font-bold text-text bg-transparent outline-none text-center"
                dir="ltr"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto pb-10">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={`w-full py-4 font-bold text-lg rounded-2xl transition-all ${
            canSubmit
              ? 'bg-gradient-to-r from-accent to-accent2 text-white shadow-lg hover:shadow-xl active:scale-[0.98]'
              : 'bg-surface text-text3'
          }`}
        >
          המשך ←
        </button>
        <p className="text-xs text-text3 text-center mt-3">ℹ️ הכל ניתן לשינוי בהגדרות</p>
      </div>
    </div>
  )
}
