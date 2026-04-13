import { getSalary, getFixedTotal, getTotalSpent, formatNIS } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import type { Transaction, UserSettings } from '../../lib/types'

interface SummaryGridProps {
  transactions: Transaction[]
  settings: UserSettings
}

export function SummaryGrid({ transactions, settings }: SummaryGridProps) {
  const salary = getSalary(settings.salary_raised)
  const fixed = getFixedTotal()
  const spent = getTotalSpent(transactions)

  const animatedSalary = useAnimatedNumber(salary)
  const animatedFixed = useAnimatedNumber(fixed)
  const animatedSpent = useAnimatedNumber(spent)

  return (
    <div className="grid grid-cols-3 gap-2 mb-3">
      <SummaryBox label="הכנסה נטו" value={formatNIS(animatedSalary)} />
      <SummaryBox label="קבועות" value={formatNIS(animatedFixed)} color="text-danger" />
      <SummaryBox label="שולם החודש" value={formatNIS(animatedSpent)} color="text-warning" />
    </div>
  )
}

function SummaryBox({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="bg-card rounded-xl p-3 text-center border border-border">
      <div className="text-[10px] text-text2 mb-0.5">{label}</div>
      <div className={`text-base font-bold ${color || ''}`} dir="ltr">{value}</div>
    </div>
  )
}
