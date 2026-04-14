// ============= Onboarding =============
export type OnboardingMode = 'solo' | 'family'

export type SoloIntent = 'stop_guessing' | 'exit_minus' | 'save_big' | 'just_breathe'
export type FamilyIntent = 'track_together' | 'save_together' | 'stop_fighting' | 'curious_together'
export type Intent = SoloIntent | FamilyIntent

export type OnboardingState =
  | 'welcome'
  | 'registered'
  | 'mode_selected'
  | 'profile_done'
  | 'intent_set'
  | 'path_chosen'
  | 'syncing'
  | 'first_value'
  | 'invite_shown'
  | 'completed'

export type OnboardingPath = 'bank' | 'demo' | 'manual'

export type TransactionOwnership = 'shared' | 'personal' | 'pocket'

// ============= Household =============
export interface Household {
  id: string
  name: string
  created_at: string
}

export interface HouseholdMember {
  id: string
  household_id: string
  user_id: string
  role: 'owner' | 'member'
  joined_at: string
}

export interface HouseholdInvite {
  id: string
  household_id: string
  invited_by: string
  invite_code: string
  partner_name: string | null
  status: 'pending' | 'accepted' | 'expired'
  created_at: string
  expires_at: string
}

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
  ownership: TransactionOwnership
  household_id: string | null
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
  // Onboarding fields
  onboarding_state: OnboardingState
  onboarding_mode: OnboardingMode | null
  intent: Intent | null
  display_name: string | null
  partner_name: string | null
  salary_amount: number | null
  partner_salary: number | null
  num_children: number
  savings_goal_type: string | null
  savings_goal_amount: number | null
  onboarding_completed_at: string | null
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
export type TabKey = 'dashboard' | 'add' | 'history' | 'debts' | 'savings' | 'together' | 'settings'

// ============= Savings =============
export type SavingsType = 'pension' | 'provident' | 'education_fund' | 'investment'

export interface SavingsAccount {
  id: string
  user_id: string
  account_key: string
  name: string
  type: SavingsType
  provider: string
  monthly_employee: number
  monthly_employer: number
  current_balance: number
  notes: string
  created_at: string
  updated_at: string
}

export interface SavingsSnapshot {
  id: string
  user_id: string
  account_key: string
  month: string
  balance: number
  created_at: string
}

export interface StockHolding {
  id: string
  user_id: string
  ticker: string
  name: string
  quantity: number
  avg_buy_price: number
  current_price: number
  currency: string // "USD" | "ILS"
  last_price_update: string | null
  created_at: string
  updated_at: string
}

export interface StockSearchResult {
  ticker: string
  name: string
  exchange: string
  current_price: number
  currency: string // "USD" | "ILS" | ...
}

export interface PayslipParseResult {
  gross_salary: number | null
  net_salary: number | null
  pension_employee: number | null
  pension_employer: number | null
  pension_provider: string | null
  education_fund_employee: number | null
  education_fund_employer: number | null
  education_fund_provider: string | null
  provident_employee: number | null
  provident_employer: number | null
  provident_provider: string | null
  disability_insurance: number | null
}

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
