import { formatNIS } from '../../lib/calculations'
import { HEBREW_MONTHS } from '../../lib/constants'
import type { SavingsAccount, SavingsSnapshot } from '../../lib/types'

interface Props {
  accounts: SavingsAccount[]
  snapshots: SavingsSnapshot[]
}

interface MonthData {
  month: string
  label: string
  total: number
}

export function GrowthChart({ accounts: _accounts, snapshots }: Props) {
  if (snapshots.length === 0) return null

  // Group snapshots by month, sum all account balances
  const byMonth = new Map<string, number>()
  for (const s of snapshots) {
    byMonth.set(s.month, (byMonth.get(s.month) ?? 0) + s.balance)
  }

  // Sort months chronologically, take last 12
  const sorted: MonthData[] = [...byMonth.entries()]
    .sort((a, b) => {
      const [ay, am] = a[0].split('-').map(Number)
      const [by, bm] = b[0].split('-').map(Number)
      return ay !== by ? ay - by : am - bm
    })
    .slice(-12)
    .map(([month, total]) => {
      const [, monthIdx] = month.split('-').map(Number)
      return { month, label: HEBREW_MONTHS[monthIdx] ?? month, total }
    })

  if (sorted.length < 2) return null

  const maxTotal = Math.max(...sorted.map(d => d.total))

  return (
    <div className="glass-card rounded-2xl p-4 mt-4">
      <div className="text-sm font-semibold mb-3">צמיחת חסכונות</div>
      <div className="flex items-end gap-1.5 h-28">
        {sorted.map((d, i) => {
          const pct = maxTotal > 0 ? (d.total / maxTotal) * 100 : 0
          const isLast = i === sorted.length - 1
          return (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center" style={{ height: '80px' }}>
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{
                    height: `${Math.max(pct, 4)}%`,
                    backgroundColor: isLast ? '#6366F1' : '#6366F133',
                  }}
                  title={formatNIS(d.total)}
                />
              </div>
              <div className="text-[9px] text-text3">{d.label}</div>
            </div>
          )
        })}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-text3">
        <span dir="ltr">{formatNIS(sorted[0]?.total ?? 0)}</span>
        <span dir="ltr" className="text-accent font-semibold">
          {formatNIS(sorted[sorted.length - 1]?.total ?? 0)}
        </span>
      </div>
    </div>
  )
}
