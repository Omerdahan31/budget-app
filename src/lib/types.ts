// ============= Category =============
export type CategoryKey = 'food' | 'dining' | 'fun' | 'subs' | 'energy' | 'other'

export interface CategoryDef {
  name: string
  icon: import('react').ReactNode
  defaultBudget: number
}

// ============= Transaction =============
export interface Transaction {
  id: string
  user_id: string
  amount: number
  category: CategoryKey
  description: string
  month: string // "YYYY-M" format
  created_at: string
}

export type NewTransaction = Pick<Transaction, 'amount' | 'category' | 'description' | 'month'>

// ============= User Settings =============
export interface UserSettings {
  id: string
  user_id: string
  salary_raised: boolean
  mc_frozen: boolean
  current_month: string
  budgets: Record<CategoryKey, number>
  created_at: string
  updated_at: string
}

// ============= Debt =============
export interface Debt {
  id: string
  user_id: string
  debt_key: string
  name: string
  original_amount: number
  remaining_amount: number
  monthly_payment: number
  interest_rate: number
  payments_left: number
  created_at: string
  updated_at: string
}

// ============= Fixed Expense =============
export interface FixedExpense {
  name: string
  amount: number
  icon: import('react').ReactNode
}

// ============= Quick Expense Preset =============
export interface QuickExpense {
  name: string
  amount: number
  category: CategoryKey
}

// ============= Tab =============
export type TabKey = 'dashboard' | 'add' | 'history' | 'debts' | 'settings'

// ============= Auth =============
export interface AuthState {
  user: { id: string; email: string } | null
  loading: boolean
}

// ============= Streak =============
export interface UserStreak {
  id: string
  user_id: string
  current_streak: number
  longest_streak: number
  last_logged_date: string | null
  total_days_logged: number
  created_at: string
  updated_at: string
}

// ============= Monthly Snapshot =============
export interface MonthlySnapshot {
  id: string
  user_id: string
  month: string
  total_spent: number
  total_budget: number
  category_spent: Record<CategoryKey, number>
  category_budgets: Record<CategoryKey, number>
  salary: number
  within_budget: boolean
  created_at: string
}

// ============= Toast =============
export type ToastType = 'success' | 'error' | 'info' | 'celebration'

export interface Toast {
  id: string
  type: ToastType
  message: string
  duration?: number
}

// ============= Debt Milestone =============
export interface DebtMilestone {
  percentage: number
  label: string
  reached: boolean
}
