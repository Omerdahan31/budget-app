import { getSalary, getFixedTotal, getTotalSpent, formatNIS } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import type { Transaction, UserSettings } from '../../lib/types'

interface SummaryGridProps {
  transactions: Transaction[]
  settings: UserSettings
}

export function SummaryGrid({ transactions, settings }: SummaryGridProps) {
  const salary = getSalary(settings.salary_raised, settings.salary_amount)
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
    <div className="glass-card rounded-[1.25rem] p-3 md:p-4 text-center relative overflow-hidden transition-transform duration-300 active:scale-95 group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="text-[11px] font-medium text-text2 mb-1 relative z-10">{label}</div>
      <div className={`text-lg md:text-xl font-extrabold ${color || 'text-text'} relative z-10`} dir="ltr">{value}</div>
    </div>
  )
}
