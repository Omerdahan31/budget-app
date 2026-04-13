import { useState } from 'react'
import { getTotalSpent, formatNIS } from '../../lib/calculations'
import { CATEGORIES, CATEGORY_KEYS } from '../../lib/constants'
import { Card, CardTitle } from '../ui/Card'
import { FilterChips } from '../ui/FilterChips'
import { TransactionItem } from './TransactionItem'
import type { Transaction } from '../../lib/types'

interface HistoryProps {
  transactions: Transaction[]
  onDelete: (id: string) => void
}

const FILTER_OPTIONS = [
  { key: 'all', label: 'הכל' },
  ...CATEGORY_KEYS.map(key => ({
    key,
    label: CATEGORIES[key].name,
    icon: CATEGORIES[key].icon,
  })),
]

export function History({ transactions, onDelete }: HistoryProps) {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? transactions
    : transactions.filter(tx => tx.category === filter)

  const total = getTotalSpent(filtered)

  // Group by date
  const grouped = new Map<string, Transaction[]>()
  for (const tx of filtered) {
    const dateStr = new Date(tx.created_at).toLocaleDateString('he-IL', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
    if (!grouped.has(dateStr)) grouped.set(dateStr, [])
    grouped.get(dateStr)!.push(tx)
  }

  return (
    <div className="p-4">
      {/* Filter chips */}
      <div className="mb-3">
        <FilterChips
          options={FILTER_OPTIONS}
          selected={filter}
          onChange={setFilter}
        />
      </div>

      <Card>
        <CardTitle
          action={
            total > 0 ? (
              <span className="text-text font-semibold text-sm" dir="ltr">{formatNIS(total)}</span>
            ) : undefined
          }
        >
          הוצאות החודש
        </CardTitle>

        {filtered.length === 0 ? (
          <div className="text-center py-8 text-text2 text-sm">
            {filter === 'all' ? 'אין הוצאות עדיין החודש' : `אין הוצאות ב-${CATEGORIES[filter as keyof typeof CATEGORIES]?.name || ''}`}
          </div>
        ) : (
          Array.from(grouped.entries()).map(([dateStr, txs]) => (
            <div key={dateStr} className="animate-fade-slide">
              <div className="sticky top-0 py-2 text-xs text-accent2 font-semibold border-b border-border bg-card z-10">
                {dateStr}
              </div>
              {txs.map((tx) => (
                <TransactionItem
                  key={tx.id}
                  transaction={tx}
                  onDelete={onDelete}
                />
              ))}
            </div>
          ))
        )}
      </Card>
    </div>
  )
}
