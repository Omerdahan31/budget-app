import { formatNIS, getTotalSavings, getStockPortfolioValue, getStockPnL } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import type { SavingsAccount, StockHolding } from '../../lib/types'

interface Props {
  accounts: SavingsAccount[]
  holdings: StockHolding[]
  usdIlsRate?: number | null
}

export function AssetsHero({ accounts, holdings, usdIlsRate }: Props) {
  const totalAssets = getTotalSavings(accounts) + getStockPortfolioValue(holdings, usdIlsRate)
  const animatedTotal = useAnimatedNumber(totalAssets)
  const pnl = getStockPnL(holdings, usdIlsRate)
  const hasPnl = holdings.length > 0 && pnl !== 0

  return (
    <div className="px-4 pt-4">
      <div className="glass-card rounded-[2rem] p-6 text-center overflow-hidden relative shadow-md">
        {/* Glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-success/20 rounded-full blur-3xl"></div>

        <h2 className="text-text2 font-medium text-sm mb-2 relative z-10">סה״כ נכסים</h2>

        <div className="text-5xl font-black text-text tracking-tight mb-2 relative z-10" dir="ltr">
          {formatNIS(animatedTotal)}
        </div>

        {hasPnl && (
          <div className={`text-sm font-medium flex items-center justify-center gap-1 relative z-10 ${pnl >= 0 ? 'text-success' : 'text-text2'}`}>
            {pnl >= 0 ? '▲' : '▼'} {formatNIS(Math.abs(pnl))} רווח/הפסד מניות
          </div>
        )}

        {/* Sparkline placeholder */}
        <div className="mt-8 h-12 w-full flex items-end justify-between px-2 gap-1.5 opacity-60">
           {[40, 45, 30, 60, 55, 80].map((h, i) => (
             <div key={i} className="w-full bg-success/30 rounded-t-sm transition-all hover:bg-success/50" style={{ height: `${h}%` }}></div>
           ))}
        </div>
      </div>
    </div>
  )
}
