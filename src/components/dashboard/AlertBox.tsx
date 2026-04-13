import type { ReactElement } from 'react'
import { getSpentByCategory, formatNIS } from '../../lib/calculations'
import { CATEGORIES, CATEGORY_KEYS } from '../../lib/constants'
import type { Transaction, UserSettings } from '../../lib/types'

interface AlertBoxProps {
  transactions: Transaction[]
  settings: UserSettings
}

interface Alert {
  type: 'danger' | 'warn' | 'good'
  message: string
  icon: ReactElement
}

const ALERT_ICONS = {
  danger: (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  ),
  warn: (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0 0v.008M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  good: (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

export function AlertBox({ transactions, settings }: AlertBoxProps) {
  const spent = getSpentByCategory(transactions)
  const alerts: Alert[] = []
  let allUnder70 = true

  for (const key of CATEGORY_KEYS) {
    const budget = settings.budgets[key]
    const pct = budget > 0 ? (spent[key] / budget) * 100 : 0
    const remaining = budget - spent[key]

    if (pct >= 100) {
      allUnder70 = false
      alerts.push({
        type: 'danger',
        message: `${CATEGORIES[key].name} עבר את התקציב -- כדאי לצמצם ${formatNIS(Math.abs(remaining))}`,
        icon: ALERT_ICONS.danger,
      })
    } else if (pct >= 70) {
      allUnder70 = false
      alerts.push({
        type: 'warn',
        message: `${CATEGORIES[key].name} כמעט שם! נשארו ${formatNIS(remaining)}`,
        icon: ALERT_ICONS.warn,
      })
    }
  }

  if (settings.mc_frozen) {
    alerts.push({
      type: 'good',
      message: 'מאסטרקארד מוקפא -- ממשיכים לסגור את החוב',
      icon: ALERT_ICONS.good,
    })
  }

  if (allUnder70 && transactions.length > 0) {
    alerts.push({
      type: 'good',
      message: 'כל הקטגוריות במסלול תקין',
      icon: ALERT_ICONS.good,
    })
  }

  if (alerts.length === 0) return null

  const alertStyles = {
    danger: 'bg-danger-soft border-r-2 border-r-danger border border-danger/20',
    warn: 'bg-warning/10 border-r-2 border-r-warning border border-warning/20',
    good: 'bg-success/10 border-r-2 border-r-success border border-success/20',
  }

  const textStyles = {
    danger: 'text-danger',
    warn: 'text-warning',
    good: 'text-success',
  }

  return (
    <>
      {alerts.map((alert, i) => (
        <div
          key={i}
          role="alert"
          className={`rounded-xl p-3 mb-3 text-sm flex items-center gap-2.5 animate-fade-slide ${alertStyles[alert.type]}`}
        >
          <span className={textStyles[alert.type]}>{alert.icon}</span>
          <span>{alert.message}</span>
        </div>
      ))}
    </>
  )
}
