import { QUICK_EXPENSES, CATEGORIES } from '../../lib/constants'
import type { CategoryKey } from '../../lib/types'

interface QuickAddGridProps {
  onQuickAdd: (category: CategoryKey, amount: number, description: string) => void
}

export function QuickAddGrid({ onQuickAdd }: QuickAddGridProps) {
  return (
    <div className="flex overflow-x-auto gap-2.5 pb-2 snap-x snap-mandatory scrollbar-hide">
      {QUICK_EXPENSES.map((qe) => {
        const cat = CATEGORIES[qe.category]
        return (
          <button
            key={qe.name}
            onClick={() => onQuickAdd(qe.category, qe.amount, qe.name)}
            className="snap-start min-w-[120px] flex-shrink-0 rounded-xl p-3
              border border-border bg-surface text-text text-sm text-center
              active:scale-95 transition-transform"
          >
            <span className="text-accent2">{cat.icon}</span>
            <div className="mt-1 text-xs">{qe.name}</div>
            <div className="text-accent2 font-bold text-sm mt-0.5" dir="ltr">₪{qe.amount}</div>
          </button>
        )
      })}
    </div>
  )
}
