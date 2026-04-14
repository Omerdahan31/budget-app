import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { SAVINGS_TYPES } from '../../lib/constants'
import type { SavingsAccount, SavingsType } from '../../lib/types'

type NewAccount = Omit<SavingsAccount, 'id' | 'user_id' | 'account_key' | 'created_at' | 'updated_at'>

interface Props {
  open: boolean
  onClose: () => void
  onSave: (account: NewAccount) => Promise<void>
  initial?: Partial<NewAccount>
  title?: string
}

const DEFAULTS: NewAccount = {
  name: '',
  type: 'pension',
  provider: '',
  monthly_employee: 0,
  monthly_employer: 0,
  current_balance: 0,
  notes: '',
}

export function AddSavingModal({ open, onClose, onSave, initial, title }: Props) {
  const [form, setForm] = useState<NewAccount>({ ...DEFAULTS, ...initial })
  const [saving, setSaving] = useState(false)

  function update<K extends keyof NewAccount>(key: K, value: NewAccount[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function handleSubmit() {
    if (!form.name.trim()) return
    setSaving(true)
    await onSave(form)
    setSaving(false)
    setForm({ ...DEFAULTS, ...initial })
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title ?? 'הוספת קופת חיסכון'}
      actions={
        <>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-border text-text2 text-sm hover:bg-card2"
          >
            ביטול
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving || !form.name.trim()}
            className="flex-1 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold disabled:opacity-50"
          >
            {saving ? 'שומר...' : 'שמור'}
          </button>
        </>
      }
    >
      <div className="space-y-3">
        {/* Type */}
        <div>
          <label className="text-xs text-text2 mb-1.5 block">סוג</label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(SAVINGS_TYPES) as SavingsType[]).map(t => {
              const def = SAVINGS_TYPES[t]
              const isActive = form.type === t
              return (
                <button
                  key={t}
                  onClick={() => update('type', t)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border transition-colors ${
                    isActive
                      ? 'border-accent bg-accent/10 text-accent font-semibold'
                      : 'border-border text-text2 hover:bg-card2'
                  }`}
                >
                  <span className="w-4 h-4">{def.icon}</span>
                  {def.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Name */}
        <div>
          <label className="text-xs text-text2 mb-1 block">שם</label>
          <input
            type="text"
            value={form.name}
            onChange={e => update('name', e.target.value)}
            placeholder={SAVINGS_TYPES[form.type].name}
            className="w-full px-3 py-2.5 rounded-xl border border-border bg-[#F1F5F9] text-sm focus:outline-none focus:border-accent"
          />
        </div>

        {/* Provider */}
        <div>
          <label className="text-xs text-text2 mb-1 block">חברה מנהלת (אופציונלי)</label>
          <input
            type="text"
            value={form.provider}
            onChange={e => update('provider', e.target.value)}
            placeholder="מנורה, הראל, מגדל..."
            className="w-full px-3 py-2.5 rounded-xl border border-border bg-[#F1F5F9] text-sm focus:outline-none focus:border-accent"
          />
        </div>

        {/* Monthly contributions */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs text-text2 mb-1 block">הפקדת עובד (₪/חודש)</label>
            <input
              type="number"
              min="0"
              value={form.monthly_employee || ''}
              onChange={e => update('monthly_employee', parseFloat(e.target.value) || 0)}
              placeholder="0"
              className="w-full px-3 py-2.5 rounded-xl border border-border bg-[#F1F5F9] text-sm focus:outline-none focus:border-accent"
              dir="ltr"
            />
          </div>
          <div>
            <label className="text-xs text-text2 mb-1 block">הפקדת מעסיק (₪/חודש)</label>
            <input
              type="number"
              min="0"
              value={form.monthly_employer || ''}
              onChange={e => update('monthly_employer', parseFloat(e.target.value) || 0)}
              placeholder="0"
              className="w-full px-3 py-2.5 rounded-xl border border-border bg-[#F1F5F9] text-sm focus:outline-none focus:border-accent"
              dir="ltr"
            />
          </div>
        </div>

        {/* Current balance */}
        <div>
          <label className="text-xs text-text2 mb-1 block">יתרה נוכחית (₪)</label>
          <input
            type="number"
            min="0"
            value={form.current_balance || ''}
            onChange={e => update('current_balance', parseFloat(e.target.value) || 0)}
            placeholder="0"
            className="w-full px-3 py-2.5 rounded-xl border border-border bg-[#F1F5F9] text-sm focus:outline-none focus:border-accent"
            dir="ltr"
          />
        </div>
      </div>
    </Modal>
  )
}
