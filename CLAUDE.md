# Budget App

Personal finance app. Hebrew RTL, mobile-first. React 19 + TypeScript + Vite 8 + Tailwind 4 + Supabase.

**Live**: https://budget-app-murex-six.vercel.app

## Commands

```bash
npm run dev      # localhost:5173
npm run build    # tsc + vite build
npm run lint     # eslint
```

## Env (.env.local)

```
VITE_SUPABASE_URL=https://[project].supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

## Stack & Dependencies

React 19, Vite 8, Tailwind 4, @supabase/supabase-js, @phosphor-icons/react (weight="duotone", size=20), Heebo font. No state management library — hooks + props.

## Architecture

App.tsx gates auth → loads data via hooks → renders active tab + DrawerMenu (hamburger drawer, not tab bar) + FAB ("+" button).

**Tabs**: dashboard | add | history | debts | settings

**Data flow**: hooks in App.tsx → props down to components. Mutations use optimistic updates. Realtime subscription on `transactions` only.

## Hooks

| Hook | Returns |
|------|---------|
| `useAuth()` | user, loading, signUp, signIn, signOut |
| `useTransactions(id)` | transactions, loading, addTransaction, deleteTransaction, currentMonth |
| `useSettings(id)` | settings, loading, updateSettings, updateBudget, resetBudgets |
| `useDebts(id)` | debts, loading, updateDebt, refetch |
| `useStreaks(id)` | streak, loading, updateStreak, celebrationMilestone, dismissCelebration |
| `useToast()` | toasts, showToast, dismissToast |
| `useApiKey(id)` | hasKey, loading, generateKey, revokeKey |
| `useAnimatedNumber(n)` | smoothly animated number |

## Supabase Tables

- **profiles**: id (FK→auth.users), display_name
- **user_settings**: user_id (unique), salary_raised, mc_frozen, current_month ("YYYY-M"), budgets (JSONB)
- **transactions**: user_id, amount, category (food|dining|fun|subs|energy|other), description, month ("YYYY-M"). Index: (user_id, month)
- **debts**: user_id, debt_key (unique per user), name, original_amount, remaining_amount, monthly_payment, interest_rate, payments_left
- **user_streaks**: user_id, current_streak, longest_streak, last_logged_date ("YYYY-MM-DD"), total_days_logged
- **api_keys**: user_id, key_hash (SHA-256), name
- **push_subscriptions**: user_id, endpoint, p256dh, auth

All tables: RLS enabled, `auth.uid() = user_id`. Trigger `handle_new_user()` creates profile + settings + 3 default debts on signup.

## Month Format

**"YYYY-M" with 0-indexed months** — April 2026 = "2026-3". Always Israel timezone (Asia/Jerusalem).

## Key Constants (src/lib/constants.tsx)

- `BASE_SALARY=14150`, `RAISED_SALARY=18150`
- 6 categories: food(1000), dining(800), fun(1200), subs(235), energy(85), other(200)
- Fixed expenses total: 10,011 ₪/month
- 3 default debts: dad(91K,0%), bank(46K,9%), mc(17.5K,14%)
- 8 quick expense presets, streak milestones [7,14,30,60,100]

## Key Calculations (src/lib/calculations.ts)

- `getSafeToSpend(raised, spent, budgets)` → MIN(salary-based, budget-based) — primary metric
- `getDailyBudget(budgets, spent)` → remaining / days left
- `getBarStatusTiered(pct)` → ok(<70%) | warn(70-89%) | caution(90-99%) | over(100%+)
- `formatNIS(n)` → "₪1,234"
- `getDebtMilestones(original, remaining)` → [{percentage, label, reached}]

## Design System

**Light theme** with glassmorphism. Cards use `.glass-card` (blur + semi-transparent white). Body has subtle gradient background.

- Brand: `#6366F1` (indigo), `#8B5CF6` (violet)
- Semantic: success `#10B981`, warning `#F59E0B`, danger `#EF4444`
- Text: `#0F172A` / `#475569` / `#94A3B8`
- Animations: `.animate-fade-slide`, `.animate-celebration`, `.animate-drawer-in/out`, `.stagger-1/2/3/4`
- Numbers always `dir="ltr"` in RTL layout

## Conventions

- Files: PascalCase components, camelCase hooks/utils
- Icons: always Phosphor (`@phosphor-icons/react`), never emoji
- New tab: add to `TabKey` type → `MENU_ITEMS` in TabBar.tsx → render in App.tsx
- New hook: follow `useDebts.ts` pattern (useState + useEffect fetch + useCallback mutations + optimistic updates)
- New table: `gen_random_uuid()` PK, RLS, per-operation policies, update trigger if seeding defaults

## Edge Functions

- **log-expense**: Apple Shortcuts → auto-categorize merchant → insert transaction. Auth via x-api-key header.

## PWA

manifest.json + sw.js (cache + push handler ready). Icons: 192/512/maskable/apple-touch.

## Planned (docs/)

- **savings-plan.md**: Savings section — payslip upload (Claude Vision parsing), stock holdings, net worth
- **onboarding-research-plan.md**: 5-screen onboarding flow

## Quirks

1. Month = "YYYY-M" **0-indexed** (April = "2026-3")
2. Category icons are ReactNode (Phosphor), not strings
3. Only current month transactions loaded
4. Streaks reset if a day is skipped
5. `glass-card` defined in index.css, not Tailwind config
6. Hebrew only, no i18n
