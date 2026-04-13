import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { CATEGORIES, CATEGORY_KEYS } from '../../lib/constants'
import type { CategoryKey } from '../../lib/types'

interface EditBudgetsModalProps {
  open: boolean
  onClose: () => void
  budgets: Record<CategoryKey, number>
  onSave: (budgets: Record<CategoryKey, number>) => void
}

export function EditBudgetsModal({ open, onClose, budgets, onSave }: EditBudgetsModalProps) {
  const [values, setValues] = useState(budgets)

  function handleOpen() {
    setValues(budgets)
  }

  // Sync values when modal opens
  if (open && JSON.stringify(values) === '{}') {
    handleOpen()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="עריכת תקציב"
      actions={
        <>
          <button
            onClick={() => { onSave(values); onClose() }}
            className="flex-1 py-2.5 rounded-lg bg-accent text-white font-semibold"
          >
            שמור
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg bg-card2 text-text"
          >
            ביטול
          </button>
        </>
      }
    >
      {CATEGORY_KEYS.map((key) => (
        <div key={key} className="flex justify-between items-center py-2">
          <label className="text-sm flex items-center gap-2"><span className="text-text2">{CATEGORIES[key].icon}</span> {CATEGORIES[key].name}</label>
          <input
            type="number"
            value={values[key] ?? 0}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, [key]: parseInt(e.target.value) || 0 }))
            }
            className="w-24 bg-card2 border border-border text-text rounded-md p-2 text-center text-sm"
            dir="ltr"
            inputMode="numeric"
          />
        </div>
      ))}
    </Modal>
  )
}
