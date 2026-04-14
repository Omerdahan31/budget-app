import { formatNIS, getNetWorth, getTotalSavings, getStockPortfolioValue } from '../../lib/calculations'
import type { SavingsAccount, StockHolding, Debt } from '../../lib/types'

interface Props {
  accounts: SavingsAccount[]
  holdings: StockHolding[]
  debts: Debt[]
  usdIlsRate?: number | null
}

export function NetWorthBanner({ accounts, holdings, debts, usdIlsRate }: Props) {
  if (accounts.length === 0 && holdings.length === 0) return null

  const savings = getTotalSavings(accounts)
  const stocks = getStockPortfolioValue(holdings, usdIlsRate)
  const debtsTotal = debts.reduce((s, d) => s + d.remaining_amount, 0)
  const netWorth = getNetWorth(accounts, holdings, debts, usdIlsRate)
  const isPositive = netWorth >= 0

  return (
    <div className="glass-card rounded-2xl p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-text2 uppercase tracking-wide">שווי נקי</span>
        <span
          className={`text-xl font-bold ${isPositive ? 'text-success' : 'text-danger'}`}
          dir="ltr"
        >
          {isPositive ? '' : '-'}{formatNIS(Math.abs(netWorth))}
        </span>
      </div>

      <div className="flex gap-3 text-xs text-text2">
        {savings > 0 && (
          <span>
            חסכונות{' '}
            <span className="text-success font-medium" dir="ltr">
              +{formatNIS(savings)}
            </span>
          </span>
        )}
        {stocks > 0 && (
          <span>
            מניות{' '}
            <span className="text-success font-medium" dir="ltr">
              +{formatNIS(stocks)}
            </span>
          </span>
        )}
        {debtsTotal > 0 && (
          <span>
            חובות{' '}
            <span className="text-danger font-medium" dir="ltr">
              -{formatNIS(debtsTotal)}
            </span>
          </span>
        )}
      </div>
    </div>
  )
}
