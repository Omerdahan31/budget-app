import { TrashIcon, ArrowUpIcon, ArrowDownIcon } from '@phosphor-icons/react'
import { formatNIS, formatUSD, formatCurrency } from '../../lib/calculations'
import type { StockHolding } from '../../lib/types'

interface Props {
  holding: StockHolding
  usdIlsRate: number | null
  onDelete: () => void
}

export function StockCard({ holding, usdIlsRate, onDelete }: Props) {
  const { ticker, name, quantity, avg_buy_price, current_price, currency, last_price_update } = holding
  const isUSD = currency === 'USD'

  const value = quantity * current_price
  const pnl = (current_price - avg_buy_price) * quantity
  const pnlPct = avg_buy_price > 0 ? ((current_price - avg_buy_price) / avg_buy_price) * 100 : 0
  const isPositive = pnl >= 0

  // ILS equivalents for USD holdings
  const valueIls = isUSD && usdIlsRate ? value * usdIlsRate : null

  const lastUpdate = last_price_update
    ? new Intl.DateTimeFormat('he-IL', {
        timeZone: 'Asia/Jerusalem',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(last_price_update))
    : null

  return (
    <div className="glass-card rounded-2xl p-4 mb-3">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-1 bg-accent/10 text-accent rounded-lg text-xs font-bold tracking-wide">
            {ticker}
          </span>
          <span className="font-medium text-sm">{name}</span>
        </div>
        <button
          onClick={onDelete}
          className="w-7 h-7 flex items-center justify-center text-text3 hover:text-danger rounded-lg hover:bg-danger/10 transition-colors"
        >
          <TrashIcon size={14} />
        </button>
      </div>

      <div className="flex items-end justify-between">
        <div>
          {/* Primary value — in original currency */}
          <div className="text-xl font-bold" dir="ltr">
            {formatCurrency(value, currency)}
          </div>

          {/* Price breakdown */}
          <div className="text-xs text-text2 mt-0.5" dir="ltr">
            {quantity % 1 === 0 ? quantity.toFixed(0) : quantity.toFixed(4)} יחידות ×{' '}
            {formatCurrency(current_price, currency)}
          </div>

          {/* ILS equivalent for USD stocks */}
          {isUSD && valueIls !== null && (
            <div className="text-xs text-text3 mt-0.5" dir="ltr">
              ≈ {formatNIS(valueIls)}
            </div>
          )}

          {lastUpdate && (
            <div className="text-[10px] text-text3 mt-0.5">עודכן: {lastUpdate}</div>
          )}
        </div>

        {avg_buy_price > 0 && (
          <div className="text-left">
            <div
              className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-success' : 'text-danger'}`}
              dir="ltr"
            >
              {isPositive ? <ArrowUpIcon size={14} weight="bold" /> : <ArrowDownIcon size={14} weight="bold" />}
              <span>
                {isPositive ? '+' : ''}
                {isUSD ? formatUSD(pnl) : formatNIS(pnl)}
              </span>
              <span className="text-xs font-normal opacity-70">
                ({isPositive ? '+' : ''}
                {pnlPct.toFixed(1)}%)
              </span>
            </div>
            {/* PnL in ILS for USD stocks */}
            {isUSD && usdIlsRate && (
              <div className="text-[10px] text-text3 mt-0.5" dir="ltr">
                ≈ {pnl >= 0 ? '+' : ''}{formatNIS(pnl * usdIlsRate)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
