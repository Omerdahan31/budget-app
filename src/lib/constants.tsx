import type { ReactNode } from 'react'
import type { CategoryKey, CategoryDef, FixedExpense, QuickExpense, SavingsType } from './types'
import {
  ShoppingCartIcon, ForkKnifeIcon, ConfettiIcon, DeviceMobileIcon, GasPumpIcon, PackageIcon,
  HouseSimpleIcon, BankIcon, HandCoinsIcon, CreditCardIcon, WifiHighIcon, TrendDownIcon,
  FireIcon, BarbellIcon, TrophyIcon, SparkleIcon, CrownIcon,
  PiggyBankIcon, BriefcaseIcon, GraduationCapIcon, TrendUpIcon,
} from '@phosphor-icons/react'

// ============= Salary =============
export const BASE_SALARY = 14150
export const RAISED_SALARY = 18150

// ============= Categories =============
export const CATEGORIES: Record<CategoryKey, CategoryDef> = {
  food:   { name: 'סופר/מזון',       icon: <ShoppingCartIcon />,  defaultBudget: 1000 },
  dining: { name: 'מסעדות',          icon: <ForkKnifeIcon />,     defaultBudget: 800 },
  fun:    { name: 'בילויים/מזומן',   icon: <ConfettiIcon />,      defaultBudget: 1200 },
  subs:   { name: 'מנויים',          icon: <DeviceMobileIcon />,  defaultBudget: 235 },
  energy: { name: 'דלק/אנרגיה',     icon: <GasPumpIcon />,       defaultBudget: 85 },
  other:  { name: 'שונות',           icon: <PackageIcon />,       defaultBudget: 200 },
}

export const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[]

// ============= Default Budgets =============
export const DEFAULT_BUDGETS: Record<CategoryKey, number> = Object.fromEntries(
  Object.entries(CATEGORIES).map(([k, v]) => [k, v.defaultBudget])
) as Record<CategoryKey, number>

// ============= Fixed Expenses =============
export const FIXED_EXPENSES: FixedExpense[] = [
  { name: 'שכירות',              amount: 4100, icon: <HouseSimpleIcon /> },
  { name: 'הלוואה - דיסקונט',    amount: 1176, icon: <BankIcon /> },
  { name: 'החזר לאבא',           amount: 1980, icon: <HandCoinsIcon /> },
  { name: 'כ.א.ל - מאסטרקארד',  amount: 2500, icon: <CreditCardIcon /> },
  { name: 'בזק',                 amount: 180,  icon: <WifiHighIcon /> },
  { name: 'ריבית מינוס (בערך)',  amount: 75,   icon: <TrendDownIcon /> },
]

// ============= Default Debts (seeded on signup) =============
export const DEFAULT_DEBTS = [
  {
    debt_key: 'dad',
    name: 'החזר לאבא',
    original_amount: 100000,
    remaining_amount: 91080,
    monthly_payment: 1980,
    interest_rate: 0,
    payments_left: 46,
  },
  {
    debt_key: 'bank',
    name: 'הלוואה דיסקונט',
    original_amount: 65000,
    remaining_amount: 46462,
    monthly_payment: 1176,
    interest_rate: 9,
    payments_left: 47,
  },
  {
    debt_key: 'mc',
    name: 'מאסטרקארד מתגלגל',
    original_amount: 17500,
    remaining_amount: 17500,
    monthly_payment: 2500,
    interest_rate: 14,
    payments_left: 8,
  },
]

// ============= Quick Expense Presets =============
export const QUICK_EXPENSES: QuickExpense[] = [
  { name: 'קפה',          amount: 15,  category: 'dining' },
  { name: 'סופר',         amount: 50,  category: 'food' },
  { name: 'אוכל בחוץ',   amount: 60,  category: 'dining' },
  { name: 'משלוח',        amount: 100, category: 'dining' },
  { name: 'בילוי ערב',    amount: 150, category: 'fun' },
  { name: 'דלק',          amount: 45,  category: 'energy' },
  { name: 'סופר שבועי',   amount: 250, category: 'food' },
  { name: 'מזומן',        amount: 200, category: 'fun' },
]

// ============= Gamification =============
export const STREAK_MILESTONES = [7, 14, 30, 60, 100] as const

export const DEBT_MILESTONES = [25, 50, 75, 100] as const

export const STREAK_MESSAGES: Record<number, string> = {
  7:   'שבוע ברצף! כל הכבוד!',
  14:  'שבועיים ברצף! מדהים!',
  30:  'חודש שלם! אלוף/ה!',
  60:  'חודשיים ברצף! אין עליך!',
  100: '100 ימים! אגדה חיה!',
}

export const STREAK_ICONS: Record<number, ReactNode> = {
  7:   <FireIcon weight="fill" />,
  14:  <BarbellIcon weight="fill" />,
  30:  <TrophyIcon weight="fill" />,
  60:  <SparkleIcon weight="fill" />,
  100: <CrownIcon weight="fill" />,
}

export const TOAST_DURATIONS: Record<string, number> = {
  success: 2500,
  error: 4000,
  info: 3000,
  celebration: 4000,
}

// ============= Savings Types =============
export const SAVINGS_TYPES: Record<SavingsType, { name: string; icon: ReactNode; color: string }> = {
  pension:        { name: 'פנסיה',            icon: <PiggyBankIcon />,     color: '#6366F1' },
  provident:      { name: 'קרן גמל',          icon: <BriefcaseIcon />,     color: '#8B5CF6' },
  education_fund: { name: 'קרן השתלמות',      icon: <GraduationCapIcon />, color: '#10B981' },
  investment:     { name: 'השקעה פרטית',      icon: <TrendUpIcon />,       color: '#F59E0B' },
}

export const HEBREW_MONTHS = [
  'ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני',
  'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳',
]
