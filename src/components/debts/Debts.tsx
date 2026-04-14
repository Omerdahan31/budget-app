import { getMonthlyInterest, formatNIS } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import { Card, CardTitle } from '../ui/Card'
import { DebtCard } from './DebtCard'
import { Timeline } from './Timeline'
import type { Debt, UserSettings } from '../../lib/types'

interface DebtsProps {
  debts: Debt[]
  settings: UserSettings
  hideSummary?: boolean
}

export function Debts({ debts, settings, hideSummary }: DebtsProps) {
  const totalDebt = debts.reduce((sum, d) => sum + d.remaining_amount, 0)
  const totalPaid = debts.reduce((sum, d) => sum + (d.original_amount - d.remaining_amount), 0)
  const totalInterest = debts.reduce(
    (sum, d) => sum + getMonthlyInterest(d.remaining_amount, d.interest_rate),
    0,
  )

  const animatedDebt = useAnimatedNumber(totalDebt)
  const animatedPaid = useAnimatedNumber(totalPaid)
  const animatedInterest = useAnimatedNumber(totalInterest)

  return (
    <div className={hideSummary ? "px-2" : "p-4"}>
      {!hideSummary && (
        <>
          {/* 3-column summary with motivational "total paid" */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <div className="text-[10px] text-text2 mb-0.5">סה"כ שולם</div>
              <div className="text-base font-bold text-success" dir="ltr">{formatNIS(animatedPaid)}</div>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <div className="text-[10px] text-text2 mb-0.5">סה"כ חוב</div>
              <div className="text-base font-bold text-warning" dir="ltr">{formatNIS(animatedDebt)}</div>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <div className="text-[10px] text-text2 mb-0.5">ריבית/חודש</div>
              <div className="text-base font-bold text-text2" dir="ltr">~{formatNIS(animatedInterest)}</div>
            </div>
          </div>

          {/* Interest savings message if MC frozen */}
          {settings.mc_frozen && (
            <div className="bg-success/10 border border-success/20 rounded-xl p-3 mb-3 text-sm flex items-center gap-2 animate-fade-slide">
              <span className="text-success">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <span>על ידי הקפאת המאסטרקארד, חוסכים בריבית כל חודש</span>
            </div>
          )}
        </>
      )}

      <Card>
        <CardTitle>מפת חובות</CardTitle>
        {debts.map((debt) => (
          <DebtCard key={debt.debt_key} debt={debt} />
        ))}
      </Card>

      <Card>
        <CardTitle>ציר זמן</CardTitle>
        <Timeline debts={debts} settings={settings} />
      </Card>
    </div>
  )
}
