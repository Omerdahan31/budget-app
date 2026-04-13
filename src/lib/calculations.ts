import type { Transaction, CategoryKey } from './types'
import { BASE_SALARY, RAISED_SALARY, FIXED_EXPENSES, CATEGORIES } from './constants'

/**
 * Get the current month string in "YYYY-M" format (Israel timezone).
 */
export function getCurrentMonth(): string {
  const now = new Date()
  // Use Israel timezone to determine the month boundary
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: 'numeric',
  })
  const parts = formatter.formatToParts(now)
  const year = parts.find(p => p.type === 'year')!.value
  const month = parseInt(parts.find(p => p.type === 'month')!.value) - 1
  return `${year}-${month}`
}

/**
 * Get salary based on raise status.
 */
export function getSalary(salaryRaised: boolean): number {
  return salaryRaised ? RAISED_SALARY : BASE_SALARY
}

/**
 * Sum of all fixed monthly expenses.
 */
export function getFixedTotal(): number {
  return FIXED_EXPENSES.reduce((sum, e) => sum + e.amount, 0)
}

/**
 * Total of all category budgets.
 */
export function getTotalBudget(budgets: Record<CategoryKey, number>): number {
  return Object.values(budgets).reduce((a, b) => a + b, 0)
}

/**
 * Total spent this month from transactions.
 */
export function getTotalSpent(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => sum + tx.amount, 0)
}

/**
 * Spending grouped by category.
 */
export function getSpentByCategory(transactions: Transaction[]): Record<CategoryKey, number> {
  const spent = {} as Record<CategoryKey, number>
  for (const key of Object.keys(CATEGORIES) as CategoryKey[]) {
    spent[key] = 0
  }
  for (const tx of transactions) {
    if (tx.category in spent) {
      spent[tx.category] += tx.amount
    }
  }
  return spent
}

/**
 * Available budget = salary - fixed expenses - total spent.
 */
export function getAvailableBudget(
  salaryRaised: boolean,
  totalSpent: number,
): number {
  return getSalary(salaryRaised) - getFixedTotal() - totalSpent
}

/**
 * Days remaining in the current month (inclusive of today).
 */
export function getDaysLeftInMonth(): number {
  const now = new Date()
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  return lastDay - now.getDate() + 1
}

/**
 * Daily budget = remaining category budget / days left.
 */
export function getDailyBudget(
  budgets: Record<CategoryKey, number>,
  totalSpent: number,
): number {
  const remaining = getTotalBudget(budgets) - totalSpent
  const days = getDaysLeftInMonth()
  return Math.max(0, Math.round(remaining / days))
}

/**
 * Bar status based on percentage.
 */
export function getBarStatus(pct: number): 'ok' | 'warn' | 'over' {
  if (pct >= 100) return 'over'
  if (pct >= 70) return 'warn'
  return 'ok'
}

/**
 * Monthly interest for a debt.
 */
export function getMonthlyInterest(remaining: number, annualRate: number): number {
  if (annualRate <= 0) return 0
  return Math.round((remaining * annualRate / 100) / 12)
}

/**
 * Percentage of debt already paid.
 */
export function getDebtPaidPct(original: number, remaining: number): number {
  if (original <= 0) return 0
  return ((original - remaining) / original) * 100
}

/**
 * Format a number as NIS currency string.
 */
export function formatNIS(amount: number): string {
  return `₪${Math.abs(amount).toLocaleString('he-IL')}`
}

/**
 * "Safe to spend" - the primary metric.
 * Conservative estimate: min of salary-based remaining and budget-based remaining.
 */
export function getSafeToSpend(
  salaryRaised: boolean,
  totalSpent: number,
  budgets: Record<CategoryKey, number>,
): number {
  const salaryBased = getAvailableBudget(salaryRaised, totalSpent)
  const budgetBased = getTotalBudget(budgets) - totalSpent
  return Math.max(0, Math.min(salaryBased, budgetBased))
}

/**
 * Spending percentage for the ring visualization.
 */
export function getSpendingPercentage(totalSpent: number, totalBudget: number): number {
  if (totalBudget <= 0) return 0
  return (totalSpent / totalBudget) * 100
}

/**
 * Today's date in "YYYY-MM-DD" format, Israel timezone.
 */
export function getTodayDateIsrael(): string {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  return formatter.format(now)
}

/**
 * Yesterday's date in "YYYY-MM-DD" format, Israel timezone.
 */
export function getYesterdayDateIsrael(): string {
  const now = new Date()
  now.setDate(now.getDate() - 1)
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  return formatter.format(now)
}

/**
 * Debt milestones (25%, 50%, 75%, 100%) with reached status.
 */
export function getDebtMilestones(
  originalAmount: number,
  remainingAmount: number,
): { percentage: number; label: string; reached: boolean }[] {
  const paidPct = getDebtPaidPct(originalAmount, remainingAmount)
  return [
    { percentage: 25,  label: '25%', reached: paidPct >= 25 },
    { percentage: 50,  label: '50%', reached: paidPct >= 50 },
    { percentage: 75,  label: '75%', reached: paidPct >= 75 },
    { percentage: 100, label: '100%', reached: paidPct >= 100 },
  ]
}

/**
 * Budget bar status with 4 tiers instead of 3.
 */
export function getBarStatusTiered(pct: number): 'ok' | 'warn' | 'caution' | 'over' {
  if (pct >= 100) return 'over'
  if (pct >= 90) return 'caution'
  if (pct >= 70) return 'warn'
  return 'ok'
}
