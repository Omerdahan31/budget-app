import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { formatNIS, getCurrentMonth } from '../../lib/calculations'
import { SAVINGS_TYPES } from '../../lib/constants'
import type { SavingsAccount } from '../../lib/types'

interface Props {
  open: boolean
  onClose: () => void
  accounts: SavingsAccount[]
  onUpdate: (accountKey: string, balance: number, month: string) => Promise<void>
}

export function UpdateBalanceModal({ open, onClose, accounts, onUpdate }: Props) {
  const currentMonth = getCurrentMonth()
  const [balances, setBalances] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  function getInput(key: string, fallback: number) {
    return balances[key] !== undefined ? balances[key] : String(fallback)
  }

  async function handleSave() {
    setSaving(true)
    const updates = accounts.filter(a => {
      const val = parseFloat(balances[a.account_key])
      return !isNaN(val) && val !== a.current_balance
    })
    await Promise.all(
      updates.map(a =>
        onUpdate(a.account_key, parseFloat(balances[a.account_key]), currentMonth),
      ),
    )
    setSaving(false)
    setBalances({})
    onClose()
  }

  // Display month label (e.g. "אפר׳ 2026")
  const [year, monthIdx] = currentMonth.split('-').map(Number)
  const MONTHS = ['ינו׳','פבר׳','מרץ','אפר׳','מאי','יוני','יולי','אוג׳','ספט׳','אוק׳','נוב׳','דצמ׳']
  const monthLabel = `${MONTHS[monthIdx]} ${year}`

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`עדכון יתרות — ${monthLabel}`}
      actions={
        <>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-border text-text2 text-sm hover:bg-card2"
          >
            ביטול
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold disabled:opacity-50"
          >
            {saving ? 'שומר...' : 'עדכן'}
          </button>
        </>
      }
    >
      <div className="space-y-3">
        {accounts.length === 0 && (
          <p className="text-sm text-text2 text-center py-4">אין קופות להציג</p>
        )}
        {accounts.map(a => {
          const typeDef = SAVINGS_TYPES[a.type]
          return (
            <div key={a.account_key} className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${typeDef.color}18`, color: typeDef.color }}
              >
                {typeDef.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{a.name}</div>
                <div className="text-xs text-text2" dir="ltr">
                  נוכחי: {formatNIS(a.current_balance)}
                </div>
              </div>
              <input
                type="number"
                min="0"
                value={getInput(a.account_key, a.current_balance)}
                onChange={e =>
                  setBalances(prev => ({ ...prev, [a.account_key]: e.target.value }))
                }
                className="w-28 px-2.5 py-2 rounded-xl border border-border bg-card/50 text-sm focus:outline-none focus:border-accent text-left"
                dir="ltr"
              />
            </div>
          )
        })}
      </div>
    </Modal>
  )
}
