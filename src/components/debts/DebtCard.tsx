import { getDebtPaidPct, getMonthlyInterest, getDebtMilestones } from '../../lib/calculations'
import { ProgressBar } from '../ui/ProgressBar'
import type { Debt } from '../../lib/types'

interface DebtCardProps {
  debt: Debt
}

export function DebtCard({ debt }: DebtCardProps) {
  const paidPct = getDebtPaidPct(debt.original_amount, debt.remaining_amount)
  const monthlyInterest = getMonthlyInterest(debt.remaining_amount, debt.interest_rate)
  const milestones = getDebtMilestones(debt.original_amount, debt.remaining_amount)

  return (
    <div className="mb-6 last:mb-0">
      <div className="flex justify-between font-semibold mb-1">
        <span>{debt.name}</span>
        <span className="text-warning text-sm" dir="ltr">₪{debt.remaining_amount.toLocaleString()}</span>
      </div>
      <div className="text-xs text-text2 mb-2">
        {debt.interest_rate > 0 ? `ריבית: ${debt.interest_rate}% | ` : 'ללא ריבית | '}
        {debt.monthly_payment.toLocaleString()} ₪/חודש |
        {' '}{debt.payments_left} תשלומים
        {monthlyInterest > 0 && ` | ריבית חודשית: ~₪${monthlyInterest}`}
      </div>

      <ProgressBar
        percentage={paidPct}
        height={14}
        showLabel
        label={`${Math.round(paidPct)}% שולם`}
      />

      {/* Milestone checkpoints */}
      <div className="flex justify-between items-center mt-3 px-1 relative">
        {/* Connecting line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2" />

        {milestones.map((m) => (
          <div key={m.percentage} className="flex flex-col items-center relative z-10">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold
                transition-all duration-300
                ${m.reached
                  ? 'bg-success text-white'
                  : 'bg-card2 border-2 border-border text-text3'
                }`}
            >
              {m.reached ? (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                m.label
              )}
            </div>
            <span className="text-[9px] text-text3 mt-1">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
