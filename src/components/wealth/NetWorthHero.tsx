import { formatNIS, getNetWorth } from '../../lib/calculations'
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import type { SavingsAccount, StockHolding, Debt } from '../../lib/types'

interface Props {
  accounts: SavingsAccount[]
  holdings: StockHolding[]
  debts: Debt[]
  usdIlsRate?: number | null
}

export function NetWorthHero({ accounts, holdings, debts, usdIlsRate }: Props) {
  const netWorth = getNetWorth(accounts, holdings, debts, usdIlsRate)
  const animatedNetWorth = useAnimatedNumber(netWorth)
  const isPositive = netWorth >= 0

  return (
    <div className="px-4 pt-4">
      <div className="glass-card rounded-[2rem] p-6 text-center overflow-hidden relative shadow-md">
        {/* Glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-success/20 rounded-full blur-3xl"></div>
        
        <h2 className="text-text2 font-medium text-sm mb-2 relative z-10">שווי נקי</h2>
        
        <div className="text-5xl font-black text-text tracking-tight mb-2 relative z-10" dir="ltr">
          {isPositive ? '' : '-'}{formatNIS(Math.abs(animatedNetWorth))}
        </div>
        
        <div className="text-success text-sm font-medium flex items-center justify-center gap-1 relative z-10 transition-opacity">
          ▲ ₪0 מחודש שעבר
        </div>
        
        {/* Sparkline placeholder */}
        <div className="mt-8 h-12 w-full flex items-end justify-between px-2 gap-1.5 opacity-60">
           {[40, 45, 30, 60, 55, 80].map((h, i) => (
             <div key={i} className="w-full bg-accent/30 rounded-t-sm transition-all hover:bg-accent/50" style={{ height: `${h}%` }}></div>
           ))}
        </div>
      </div>
    </div>
  )
}
