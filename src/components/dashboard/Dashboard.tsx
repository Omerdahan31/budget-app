import { AlertBox } from './AlertBox'
import { BudgetBars } from './BudgetBars'
import { FixedExpenses } from './FixedExpenses'
import { DebtOverview } from './DebtOverview'
import { NetWorthHero } from '../wealth/NetWorthHero'
import { CATEGORIES } from '../../lib/constants'
import type { Transaction, UserSettings, SavingsAccount, StockHolding, Debt } from '../../lib/types'

interface DashboardProps {
  transactions: Transaction[]
  settings: UserSettings
  onEditBudgets: () => void
  savingsAccounts?: SavingsAccount[]
  stockHoldings?: StockHolding[]
  debts?: Debt[]
  usdIlsRate?: number | null
}

export function Dashboard({ transactions, settings, onEditBudgets, savingsAccounts, stockHoldings, debts, usdIlsRate }: DashboardProps) {
  // Get 5 most recent transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)

  const hasFinancialData = (savingsAccounts?.length ?? 0) > 0 || (stockHoldings?.length ?? 0) > 0 || (debts?.length ?? 0) > 0

  return (
    <div className="p-4 pt-1 mb-8 space-y-6">
      {/* שווי נקי (Net Worth) */}
      {hasFinancialData && (
        <section className="-mx-4">
          <NetWorthHero
            accounts={savingsAccounts ?? []}
            holdings={stockHoldings ?? []}
            debts={debts ?? []}
            usdIlsRate={usdIlsRate}
          />
        </section>
      )}

      {/* תובנות (Insights) */}
      <section>
        <h2 className="text-sm font-bold text-text2 mb-3 px-1 tracking-wide">תובנות</h2>
        <div className="flex overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory gap-4 hide-scrollbar">
          {/* Insight 1: Alerts */}
          <div className="snap-center min-w-[85vw] md:min-w-[320px]">
             <AlertBox transactions={transactions} settings={settings} />
          </div>
          {/* Insight 2: Tip */}
          <div className="snap-center min-w-[85vw] md:min-w-[320px] glass-card rounded-[1.5rem] p-4 border-l-[3px] border-l-success flex flex-col gap-2 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="text-xl mt-0.5">💡</span>
              <div>
                <h3 className="font-bold text-text text-[15px] mb-1">השבוע כדאי לבשל בבית</h3>
                <p className="text-sm text-text2 leading-relaxed">הוצאתם פחות על קניות בסופר ויותר על מסעדות. בואו נאזן את התקציב לשארית החודש.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* הוצאות אחרונות (Recent Transactions) */}
      <section>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm font-bold text-text2 tracking-wide">הוצאות אחרונות</h2>
        </div>
        <div className="glass-card rounded-[1.5rem] p-4 border border-border/50 shadow-sm">
          {recentTransactions.length > 0 ? (
            <div className="flex flex-col">
              {recentTransactions.map(tx => {
                const cat = CATEGORIES[tx.category] || CATEGORIES.other
                return (
                  <div key={tx.id} className="flex justify-between items-center py-3 border-b border-border/50 last:border-0 last:pb-1 first:pt-1">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 flex items-center justify-center bg-card2 rounded-xl text-accent2 text-base">
                        {cat.icon}
                      </span>
                      <div className="text-sm font-medium">{tx.description || cat.name}</div>
                    </div>
                    <div className="font-bold text-text text-sm" dir="ltr">
                      ₪{tx.amount.toLocaleString()}-
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-6 text-sm text-text3">
              🌱 חודש חדש, דף נקי! הוסיפו את ההוצאה הראשונה
            </div>
          )}
        </div>
      </section>

      {/* מצב הקטגוריות */}
      <section>
        <BudgetBars transactions={transactions} settings={settings} onEditBudgets={onEditBudgets} />
      </section>

      {/* סקירת חובות (Debt Overview) */}
      {debts && debts.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-text2 mb-3 px-1 tracking-wide">חובות</h2>
          <DebtOverview debts={debts} settings={settings} />
        </section>
      )}

      {/* הוצאות קבועות */}
      <section>
        <FixedExpenses />
      </section>
    </div>
  )
}
