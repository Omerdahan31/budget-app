import type { ReactNode } from 'react'
import { MoneyIcon, CreditCardIcon, HandCoinsIcon, BankIcon, TargetIcon } from '@phosphor-icons/react'
import type { Debt, UserSettings } from '../../lib/types'

interface TimelineProps {
  debts: Debt[]
  settings: UserSettings
}

interface TimelineEvent {
  date: Date
  icon: ReactNode
  text: string
  color: string
  freed?: number
  isFreedom?: boolean
}

export function Timeline({ debts, settings }: TimelineProps) {
  const now = new Date()
  const events: TimelineEvent[] = []

  if (settings.salary_raised) {
    events.push({ date: now, icon: <MoneyIcon />, text: 'שכר עודכן ל-18,150 ₪', color: 'bg-success' })
  }

  if (settings.mc_frozen) {
    const mcDebt = debts.find(d => d.debt_key === 'mc')
    if (mcDebt) {
      const mcDate = new Date(now.getFullYear(), now.getMonth() + mcDebt.payments_left, 1)
      events.push({
        date: mcDate,
        icon: <CreditCardIcon />,
        text: 'מאסטרקארד נסגר',
        color: 'bg-success',
        freed: mcDebt.monthly_payment,
      })
    }
  }

  for (const debt of debts) {
    if (debt.debt_key === 'mc' && settings.mc_frozen) continue
    const endDate = new Date(now.getFullYear(), now.getMonth() + debt.payments_left, 1)
    events.push({
      date: endDate,
      icon: debt.debt_key === 'dad' ? <HandCoinsIcon /> : <BankIcon />,
      text: `סיום ${debt.name}`,
      color: 'bg-accent2',
      freed: debt.monthly_payment,
    })
  }

  events.sort((a, b) => a.date.getTime() - b.date.getTime())

  // Add "freedom date" as last event
  if (events.length > 0) {
    const lastEvent = events[events.length - 1]
    const totalFreed = events.reduce((sum, e) => sum + (e.freed || 0), 0)
    if (lastEvent.date > now) {
      events.push({
        date: lastEvent.date,
        icon: <TargetIcon />,
        text: `חופש מחובות! ${totalFreed > 0 ? `+₪${totalFreed.toLocaleString()}/חודש` : ''}`,
        color: 'bg-gold',
        isFreedom: true,
      })
    }
  }

  return (
    <div className="relative pr-6">
      {/* Vertical connecting line */}
      <div className="absolute right-[7px] top-3 bottom-3 w-px border-r-2 border-dashed border-border" />

      {events.map((event, i) => {
        const monthsAway = Math.max(0, Math.round((event.date.getTime() - now.getTime()) / (30 * 24 * 60 * 60 * 1000)))
        const dateStr = event.date.toLocaleDateString('he-IL', { month: 'short', year: 'numeric' })
        const isPast = event.date <= now

        return (
          <div key={i} className="relative py-3 animate-fade-slide" style={{ animationDelay: `${i * 80}ms` }}>
            {/* Timeline dot */}
            <div
              className={`absolute right-[-17px] top-4 w-4 h-4 rounded-full border-2
                ${isPast ? 'border-success bg-success/30' : `border-accent ${event.isFreedom ? 'bg-gold/30 border-gold' : 'bg-card'}`}`}
            />

            <div className={event.isFreedom ? 'bg-gold/10 rounded-lg p-2 -mr-1' : ''}>
              <div className={`text-sm flex items-center gap-1.5 ${event.isFreedom ? 'font-bold text-gold' : ''}`}>
                <span className="text-text2">{event.icon}</span>
                <span>{event.text}</span>
              </div>
              <div className="text-xs text-text2 mt-0.5">
                {dateStr}
                {monthsAway > 0 && ` (בעוד ${monthsAway} חודשים)`}
              </div>
              {event.freed && !event.isFreedom && (
                <div className="text-xs text-success mt-0.5">
                  +₪{event.freed.toLocaleString()}/חודש משתחררים
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
