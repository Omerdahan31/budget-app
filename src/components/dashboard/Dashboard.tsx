import { AlertBox } from './AlertBox'
import { SummaryGrid } from './SummaryGrid'
import { BudgetBars } from './BudgetBars'
import { FixedExpenses } from './FixedExpenses'
import type { Transaction, UserSettings } from '../../lib/types'

interface DashboardProps {
  transactions: Transaction[]
  settings: UserSettings
  onEditBudgets: () => void
}

export function Dashboard({ transactions, settings, onEditBudgets }: DashboardProps) {
  return (
    <div className="p-4">
      <AlertBox transactions={transactions} settings={settings} />
      <SummaryGrid transactions={transactions} settings={settings} />
      <BudgetBars transactions={transactions} settings={settings} onEditBudgets={onEditBudgets} />
      <FixedExpenses />
    </div>
  )
}
