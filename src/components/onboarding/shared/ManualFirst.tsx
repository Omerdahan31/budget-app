import { useState } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { CATEGORIES, CATEGORY_KEYS, QUICK_EXPENSES } from '../../../lib/constants'
import type { CategoryKey } from '../../../lib/types'

interface ManualFirstProps {
  onAdd: (amount: number, category: CategoryKey, description: string) => void
  onBack: () => void
}

export function ManualFirst({ onAdd, onBack }: ManualFirstProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<CategoryKey>('food')

  function handleQuickAdd(preset: typeof QUICK_EXPENSES[0]) {
    onAdd(preset.amount, preset.category, preset.name)
  }

  function handleSubmit() {
    if (!amount || Number(amount) <= 0) return
    onAdd(Number(amount), category, description)
  }

  return (
    <div className="min-h-screen flex flex-col px-6 pt-12 bg-bg">
      <button onClick={onBack} className="flex items-center gap-1 text-text2 text-sm mb-6 self-start">
        <ArrowLeftIcon size={16} /> חזרה
      </button>

      <div className="animate-fade-slide">
        <h2 className="text-xl font-bold text-text mb-1">מעולה!</h2>
        <p className="text-base text-text2 mb-8">בואו נתחיל עם ההוצאה הראשונה:</p>

        {/* Amount */}
        <div className="glass-card rounded-2xl p-5 mb-4">
          <input
            type="number"
            inputMode="numeric"
            placeholder="₪ כמה?"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full text-3xl font-black text-text bg-transparent outline-none text-center"
            dir="ltr"
            autoFocus
          />
        </div>

        {/* Description */}
        <div className="glass-card rounded-xl p-3 mb-6">
          <input
            type="text"
            placeholder="על מה? (אופציונלי)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm text-text bg-transparent outline-none"
          />
        </div>

        {/* Category */}
        <p className="text-sm font-semibold text-text mb-2">קטגוריה</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORY_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                category === key
                  ? 'bg-accent text-white'
                  : 'glass-card text-text2'
              }`}
            >
              <span className="w-5 h-5 flex items-center justify-center">{CATEGORIES[key].icon}</span>
              {CATEGORIES[key].name}
            </button>
          ))}
        </div>

        {/* Quick presets */}
        <p className="text-sm font-semibold text-text mb-2">או תבחרו מוכן</p>
        <div className="grid grid-cols-4 gap-2 mb-8">
          {QUICK_EXPENSES.map((preset) => (
            <button
              key={preset.name}
              onClick={() => handleQuickAdd(preset)}
              className="glass-card rounded-xl p-3 text-center hover:shadow-md active:scale-[0.96] transition-all"
            >
              <div className="text-xs text-text mb-0.5">{preset.name}</div>
              <div className="text-sm font-bold text-accent" dir="ltr">₪{preset.amount}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto pb-10">
        <button
          onClick={handleSubmit}
          disabled={!amount || Number(amount) <= 0}
          className={`w-full py-4 font-bold text-lg rounded-2xl transition-all ${
            amount && Number(amount) > 0
              ? 'bg-gradient-to-r from-accent to-accent2 text-white shadow-lg active:scale-[0.98]'
              : 'bg-surface text-text3'
          }`}
        >
          הוסף ✓
        </button>
      </div>
    </div>
  )
}
