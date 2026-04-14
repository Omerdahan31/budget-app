# תוכנית: סקשן חסכונות והשקעות

> תאריך: 2026-04-13
> סטטוס: ממתין למימוש

---

## Context
האפליקציה מנהלת הוצאות, תקציב וחובות. חסר חלק קריטי - **חסכונות והשקעות**.
הגישה: המשתמש מעלה תלוש שכר (PDF/תמונה) → המערכת מפרסרת עם Claude Vision ומייצרת אוטומטית את כל הקופות. השקעות פרטיות ומניות - הזנה ידנית.

## ממצאי מחקר
- **אין APIs ציבוריים** בישראל לפנסיה/גמל/השתלמות
- **מחירי מניות:** yahoo-finance2 (npm, חינם), Alpha Vantage, Finnhub, TASE OpenAPI
- **פרסינג תלוש:** Claude Vision API מפרסר PDF/תמונה בעברית → structured JSON
- **תלושי שכר ישראליים:** אין פורמט אחיד (חשבשבת, מיכפל, Hilan, Priority) → צריך AI-based parsing

## Flow למשתמש

```
1. פותח טאב "חסכונות" → ריק, CTA "התחל"
2. מעלה תלוש שכר (PDF / תמונה)
3. Claude Vision מפרסר → מציג: "מצאנו:"
   - פנסיה: הפקדת עובד ₪849, מעסיק ₪1,769
   - קרן השתלמות: עובד ₪354, מעסיק ₪1,062
4. המשתמש מאשר / מתקן → נוצרות קופות
5. אופציונלי: מוסיף השקעות פרטיות + מניות ידנית
6. כל חודש: באנר "עדכן יתרות" → הזנה ידנית של באלנס
7. מניות: מעדכנות מחיר אוטומטית פעם ביום
```

## Supabase Schema

### savings_accounts (קופות חיסכון)
```sql
CREATE TABLE savings_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  account_key TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('pension','provident','education_fund','investment')),
  provider TEXT DEFAULT '',
  monthly_employee NUMERIC(10,2) DEFAULT 0,
  monthly_employer NUMERIC(10,2) DEFAULT 0,
  current_balance NUMERIC(14,2) DEFAULT 0,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, account_key)
);
```

### savings_snapshots (היסטוריית יתרות חודשית)
```sql
CREATE TABLE savings_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  account_key TEXT NOT NULL,
  month TEXT NOT NULL,
  balance NUMERIC(14,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, account_key, month)
);
```

### stock_holdings (תיק מניות)
```sql
CREATE TABLE stock_holdings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  ticker TEXT NOT NULL,
  name TEXT NOT NULL,
  quantity NUMERIC(12,4) NOT NULL,
  avg_buy_price NUMERIC(12,2) DEFAULT 0,
  current_price NUMERIC(12,2) DEFAULT 0,
  last_price_update TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, ticker)
);
```

+ RLS על כל הטבלאות (auth.uid() = user_id)

## Types חדשים

```typescript
type SavingsType = 'pension' | 'provident' | 'education_fund' | 'investment'

interface SavingsAccount {
  id, user_id, account_key, name, type: SavingsType, provider,
  monthly_employee, monthly_employer, current_balance, notes,
  created_at, updated_at
}

interface SavingsSnapshot {
  id, user_id, account_key, month, balance, created_at
}

interface StockHolding {
  id, user_id, ticker, name, quantity, avg_buy_price,
  current_price, last_price_update, created_at, updated_at
}

interface PayslipParseResult {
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
```

## קבצים חדשים

| קובץ | תפקיד |
|------|--------|
| **Hooks** | |
| `src/hooks/useSavings.ts` | CRUD accounts + snapshots |
| `src/hooks/useStockHoldings.ts` | CRUD stock holdings |
| `src/hooks/usePayslipParser.ts` | העלאה → Edge Function → parsed result |
| **Components** | |
| `src/components/savings/Savings.tsx` | דף ראשי |
| `src/components/savings/SavingCard.tsx` | כרטיס קופה |
| `src/components/savings/StockCard.tsx` | כרטיס מניה (ticker + כמות + שווי + P&L) |
| `src/components/savings/AddSavingModal.tsx` | הוספת קופה ידנית |
| `src/components/savings/AddStockModal.tsx` | הוספת מניה |
| `src/components/savings/UpdateBalanceModal.tsx` | עדכון יתרה חודשית |
| `src/components/savings/PayslipUpload.tsx` | העלאת תלוש + אישור תוצאות |
| `src/components/savings/GrowthChart.tsx` | גרף צמיחה (CSS bars) |
| `src/components/savings/NetWorthBanner.tsx` | שווי נקי בדשבורד |
| **Edge Functions** | |
| `supabase/functions/parse-payslip/index.ts` | Claude Vision → parsed JSON |
| `supabase/functions/update-stock-prices/index.ts` | cron יומי → עדכון מחירי מניות |
| **SQL** | |
| `supabase/savings-schema.sql` | DDL + RLS |

## קבצים קיימים לעדכון

| קובץ | שינוי |
|------|-------|
| `src/lib/types.ts` | הוספת SavingsAccount, StockHolding, PayslipParseResult, עדכון TabKey |
| `src/lib/constants.tsx` | SAVINGS_TYPES עם אייקונים |
| `src/lib/calculations.ts` | getTotalSavings, getNetWorth, getStockPortfolioValue |
| `src/App.tsx` | wire hooks + tab render |
| `src/components/layout/TabBar.tsx` | הוספת 'savings' ל-MENU_ITEMS |
| `src/components/dashboard/Dashboard.tsx` | הוספת NetWorthBanner |

## Calculations חדשים

```typescript
getTotalSavings(accounts) → סה"כ יתרות
getStockPortfolioValue(holdings) → סכום (quantity × current_price)
getStockPnL(holdings) → רווח/הפסד = (current - avg_buy) × quantity
getNetWorth(accounts, holdings, debts) → חסכונות + מניות - חובות
getTotalMonthlyContributions(accounts) → סה"כ הפקדות
getTotalSavingsHistory(snapshots) → צמיחה לגרף
```

## סדר מימוש

### Phase 1: Schema + Types + Hooks
### Phase 2: UI בסיסי (קופות + הוספה ידנית)
### Phase 3: תלוש שכר (Edge Function + Claude Vision + PayslipUpload)
### Phase 4: מניות (holdings + מחיר אוטומטי)
### Phase 5: Growth + Net Worth (גרף + באנר בדשבורד)
