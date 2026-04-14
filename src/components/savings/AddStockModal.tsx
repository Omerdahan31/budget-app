import { useState } from 'react'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { Modal } from '../ui/Modal'
import { useStockSearch } from '../../hooks/useStockSearch'
import type { StockHolding, StockSearchResult } from '../../lib/types'

type NewHolding = Omit<StockHolding, 'id' | 'user_id' | 'created_at' | 'updated_at'>

interface Props {
  open: boolean
  onClose: () => void
  onSave: (holding: NewHolding) => Promise<void>
}

function formatPrice(price: number, currency: string) {
  if (price <= 0) return '—'
  const symbol = currency === 'ILS' ? '₪' : '$'
  return `${symbol}${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function AddStockModal({ open, onClose, onSave }: Props) {
  const { query, setQuery, results, searching, reset: resetSearch } = useStockSearch()

  const [selected, setSelected] = useState<StockSearchResult | null>(null)
  const [manualMode, setManualMode] = useState(false)

  const [quantity, setQuantity] = useState('')
  const [avgBuyPrice, setAvgBuyPrice] = useState('')

  // Manual-mode fields
  const [manualTicker, setManualTicker] = useState('')
  const [manualName, setManualName] = useState('')
  const [manualPrice, setManualPrice] = useState('')

  const [saving, setSaving] = useState(false)

  function resetAll() {
    resetSearch()
    setSelected(null)
    setManualMode(false)
    setQuantity('')
    setAvgBuyPrice('')
    setManualTicker('')
    setManualName('')
    setManualPrice('')
  }

  function handleClose() {
    resetAll()
    onClose()
  }

  function handleSelect(result: StockSearchResult) {
    setSelected(result)
    resetSearch()
  }

  function goBackToSearch() {
    setSelected(null)
    setManualMode(false)
    setQuantity('')
    setAvgBuyPrice('')
  }

  async function handleSubmit() {
    const qty = parseFloat(quantity)
    if (isNaN(qty) || qty <= 0) return

    let holding: NewHolding

    if (manualMode) {
      if (!manualTicker.trim() || !manualName.trim()) return
      holding = {
        ticker: manualTicker.toUpperCase().trim(),
        name: manualName.trim(),
        quantity: qty,
        avg_buy_price: parseFloat(avgBuyPrice) || 0,
        current_price: parseFloat(manualPrice) || 0,
        currency: 'ILS',
        last_price_update: null,
      }
    } else {
      if (!selected) return
      holding = {
        ticker: selected.ticker,
        name: selected.name,
        quantity: qty,
        avg_buy_price: parseFloat(avgBuyPrice) || selected.current_price,
        current_price: selected.current_price,
        currency: selected.currency === 'ILS' ? 'ILS' : selected.currency,
        last_price_update: selected.current_price > 0 ? new Date().toISOString() : null,
      }
    }

    setSaving(true)
    await onSave(holding)
    setSaving(false)
    resetAll()
    onClose()
  }

  const isStep2 = selected !== null || manualMode

  const canSubmit = (() => {
    const qty = parseFloat(quantity)
    if (isNaN(qty) || qty <= 0) return false
    if (manualMode) return !!manualTicker.trim() && !!manualName.trim()
    return selected !== null
  })()

  // ── Step 1: Search ──────────────────────────────────────────────────────────
  const searchContent = (
    <div className="space-y-3">
      <div className="relative">
        <MagnifyingGlass
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text3 pointer-events-none"
        />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="חפש לפי שם או סימול (AAPL, טבע...)"
          className="w-full pr-9 pl-8 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text3 hover:text-text2"
            aria-label="נקה חיפוש"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {searching && (
        <div className="flex justify-center py-5">
          <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {!searching && results.length > 0 && (
        <div className="border border-border rounded-xl overflow-hidden divide-y divide-border max-h-64 overflow-y-auto">
          {results.map(r => (
            <button
              key={r.ticker}
              onClick={() => handleSelect(r)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-card2 transition-colors text-right"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs font-bold text-accent">{r.ticker}</span>
                  {r.exchange && (
                    <span className="text-[10px] text-text3 bg-surface px-1.5 py-0.5 rounded-full">{r.exchange}</span>
                  )}
                </div>
                <div className="text-sm text-text truncate">{r.name}</div>
              </div>
              <div className="text-sm font-semibold text-text shrink-0" dir="ltr">
                {formatPrice(r.current_price, r.currency)}
              </div>
            </button>
          ))}
        </div>
      )}

      {!searching && query.trim().length >= 2 && results.length === 0 && (
        <p className="text-center text-sm text-text3 py-3">לא נמצאו תוצאות</p>
      )}

      {!searching && query.trim().length < 2 && (
        <p className="text-xs text-text3 text-center py-2">הקלד לפחות 2 תווים לחיפוש</p>
      )}

      <div className="text-center pt-1">
        <button
          onClick={() => setManualMode(true)}
          className="text-xs text-text3 hover:text-accent transition-colors underline-offset-2 hover:underline"
        >
          הזנה ידנית
        </button>
      </div>
    </div>
  )

  // ── Step 2a: Quantity after search selection ────────────────────────────────
  const selectedContent = selected && (
    <div className="space-y-4">
      <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-mono text-sm font-bold text-accent">{selected.ticker}</span>
              {selected.exchange && (
                <span className="text-[10px] text-text3 bg-white/70 px-2 py-0.5 rounded-full">{selected.exchange}</span>
              )}
            </div>
            <div className="text-sm font-semibold text-text leading-snug">{selected.name}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10px] text-text3 mb-0.5">מחיר נוכחי</div>
            <div className="text-base font-bold text-text" dir="ltr">
              {formatPrice(selected.current_price, selected.currency)}
            </div>
          </div>
        </div>
        <button
          onClick={goBackToSearch}
          className="mt-3 text-xs text-accent hover:underline"
        >
          שנה מניה
        </button>
      </div>

      <div>
        <label className="text-xs text-text2 mb-1 block">כמות יחידות</label>
        <input
          type="number"
          min="0"
          step="0.0001"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          placeholder="0"
          autoFocus
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
          dir="ltr"
        />
      </div>

      <div>
        <label className="text-xs text-text2 mb-1 block">
          מחיר קנייה ממוצע{' '}
          <span className="text-text3">(אופציונלי)</span>
        </label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={avgBuyPrice}
          onChange={e => setAvgBuyPrice(e.target.value)}
          placeholder={selected.current_price > 0 ? String(selected.current_price) : '0'}
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
          dir="ltr"
        />
      </div>
    </div>
  )

  // ── Step 2b: Manual mode ────────────────────────────────────────────────────
  const manualContent = (
    <div className="space-y-3">
      <button
        onClick={goBackToSearch}
        className="text-xs text-accent hover:underline mb-1 block"
      >
        חזור לחיפוש
      </button>

      <div>
        <label className="text-xs text-text2 mb-1 block">סימול (Ticker)</label>
        <input
          type="text"
          value={manualTicker}
          onChange={e => setManualTicker(e.target.value.toUpperCase())}
          placeholder="AAPL, TEVA, SPY..."
          autoFocus
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent font-mono"
          dir="ltr"
        />
      </div>

      <div>
        <label className="text-xs text-text2 mb-1 block">שם</label>
        <input
          type="text"
          value={manualName}
          onChange={e => setManualName(e.target.value)}
          placeholder="Apple Inc., טבע פארמסיוטיקל..."
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="text-xs text-text2 mb-1 block">כמות יחידות</label>
        <input
          type="number"
          min="0"
          step="0.0001"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
          placeholder="0"
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
          dir="ltr"
        />
      </div>

      <div>
        <label className="text-xs text-text2 mb-1 block">מחיר קנייה ממוצע</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={avgBuyPrice}
          onChange={e => setAvgBuyPrice(e.target.value)}
          placeholder="0"
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
          dir="ltr"
        />
      </div>

      <div>
        <label className="text-xs text-text2 mb-1 block">מחיר נוכחי — יעודכן אוטומטית</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={manualPrice}
          onChange={e => setManualPrice(e.target.value)}
          placeholder="0"
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent"
          dir="ltr"
        />
      </div>
    </div>
  )

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="הוספת מניה / קרן"
      actions={
        isStep2 ? (
          <>
            <button
              onClick={handleClose}
              className="flex-1 py-2.5 rounded-xl border border-border text-text2 text-sm hover:bg-card2"
            >
              ביטול
            </button>
            <button
              onClick={handleSubmit}
              disabled={saving || !canSubmit}
              className="flex-1 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold disabled:opacity-50"
            >
              {saving ? 'שומר...' : 'הוסף'}
            </button>
          </>
        ) : (
          <button
            onClick={handleClose}
            className="flex-1 py-2.5 rounded-xl border border-border text-text2 text-sm hover:bg-card2"
          >
            ביטול
          </button>
        )
      }
    >
      {!isStep2 && searchContent}
      {selected && selectedContent}
      {manualMode && manualContent}
    </Modal>
  )
}
