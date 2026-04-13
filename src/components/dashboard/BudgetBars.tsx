import { getSpentByCategory, formatNIS } from '../../lib/calculations'
import { CATEGORIES, CATEGORY_KEYS } from '../../lib/constants'
import { ProgressBar } from '../ui/ProgressBar'
import { Card, CardTitle } from '../ui/Card'
import type { Transaction, UserSettings } from '../../lib/types'

interface BudgetBarsProps {
  transactions: Transaction[]
  settings: UserSettings
  onEditBudgets: () => void
}

export function BudgetBars({ transactions, settings, onEditBudgets }: BudgetBarsProps) {
  const spent = getSpentByCategory(transactions)

  return (
    <Card>
      <CardTitle
        action={
          <button onClick={onEditBudgets} className="text-text2 hover:text-accent transition-colors p-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
          </button>
        }
      >
        תקציב לפי קטגוריה
      </CardTitle>

      {CATEGORY_KEYS.map((key) => {
        const cat = CATEGORIES[key]
        const budget = settings.budgets[key]
        const used = spent[key]
        const pct = budget > 0 ? (used / budget) * 100 : 0
        const remaining = budget - used

        // Status label
        let statusLabel = ''
        let statusColor = 'text-text3'
        if (pct >= 100) {
          statusLabel = 'חריגה'
          statusColor = 'text-danger'
        } else if (pct >= 90) {
          statusLabel = 'קרוב למקסימום'
          statusColor = 'text-danger'
        } else if (pct >= 70) {
          statusLabel = 'שים לב'
          statusColor = 'text-warning'
        } else if (pct >= 50) {
          statusLabel = 'במסלול'
          statusColor = 'text-text3'
        }

        return (
          <div key={key} className="mb-5 last:mb-0">
            <div className="flex justify-between items-center mb-1.5 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 flex items-center justify-center bg-card2 rounded-lg text-accent2">
                  {cat.icon}
                </span>
                <span className="font-medium">{cat.name}</span>
                {statusLabel && (
                  <span className={`text-[10px] ${statusColor}`}>{statusLabel}</span>
                )}
              </span>
              <span className="text-text2 text-xs" dir="ltr">
                {used.toLocaleString()} / {budget.toLocaleString()} ₪
              </span>
            </div>
            <ProgressBar percentage={pct} height={12} />
            <div className="text-xs text-text2 mt-1">
              {remaining >= 0
                ? `נשאר ${formatNIS(remaining)}`
                : `כדאי לצמצם ${formatNIS(Math.abs(remaining))}`}
            </div>
          </div>
        )
      })}
    </Card>
  )
}
