import { useState, useCallback } from 'react'
import { CategoryPicker } from './CategoryPicker'
import { QuickAddGrid } from './QuickAddGrid'
import { Card, CardTitle } from '../ui/Card'
import { CATEGORIES } from '../../lib/constants'
import { formatNIS, getSpentByCategory } from '../../lib/calculations'
import type { CategoryKey, NewTransaction, TabKey, Transaction, UserSettings, ToastType } from '../../lib/types'

interface AddExpenseProps {
  currentMonth: string
  transactions: Transaction[]
  settings: UserSettings
  onAdd: (tx: NewTransaction) => Promise<void>
  onNavigate: (tab: TabKey) => void
  showToast: (type: ToastType, message: string) => void
}

export function AddExpense({ currentMonth, transactions, settings, onAdd, onNavigate, showToast }: AddExpenseProps) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<CategoryKey>('food')
  const [description, setDescription] = useState('')

  const spent = getSpentByCategory(transactions)
  const remaining = settings.budgets[category] - (spent[category] || 0)

  async function handleSubmit() {
    const numAmount = parseFloat(amount)
    if (!numAmount || numAmount <= 0) return

    await onAdd({
      amount: numAmount,
      category,
      description: description.trim(),
      month: currentMonth,
    })

    setAmount('')
    setDescription('')
    showToast('success', `${formatNIS(numAmount)} נוסף ל-${CATEGORIES[category].name}`)
  }

  const handleQuickAdd = useCallback(async (cat: CategoryKey, amt: number, desc: string) => {
    await onAdd({
      amount: amt,
      category: cat,
      description: desc,
      month: currentMonth,
    })
    showToast('success', `${desc} - ${formatNIS(amt)} נוסף!`)
    onNavigate('dashboard')
  }, [currentMonth, onAdd, onNavigate, showToast])

  return (
    <div className="p-4">
      {/* Quick expenses - horizontal scroll at top */}
      <Card>
        <CardTitle>הוצאות מהירות</CardTitle>
        <QuickAddGrid onQuickAdd={handleQuickAdd} />
      </Card>

      <Card>
        <CardTitle>הוספת הוצאה</CardTitle>

        <div className="mb-3">
          <label className="block text-sm text-text2 mb-1">סכום (₪)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            inputMode="decimal"
            dir="ltr"
            aria-label="סכום הוצאה"
            className="w-full bg-card2 border border-border text-text rounded-xl p-3.5 text-2xl text-center
              transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent-glow focus:outline-none"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm text-text2 mb-1.5">קטגוריה</label>
          <CategoryPicker selected={category} onChange={setCategory} />
          {/* Remaining in category */}
          <div className={`text-xs mt-2 ${remaining > 0 ? 'text-text2' : 'text-danger'}`}>
            {remaining > 0
              ? `נשאר ${formatNIS(remaining)} ב-${CATEGORIES[category].name}`
              : `חריגה של ${formatNIS(Math.abs(remaining))} ב-${CATEGORIES[category].name}`
            }
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-text2 mb-1">תיאור (אופציונלי)</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="מה קנית?"
            aria-label="תיאור הוצאה"
            className="w-full bg-card2 border border-border text-text rounded-xl px-3 py-2.5
              transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent-glow focus:outline-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl font-semibold text-lg text-white
            bg-gradient-to-l from-accent to-[#5B4BD4] shadow-md
            transition-all duration-200 active:scale-[0.97] hover:shadow-lg hover:shadow-accent-glow"
        >
          + הוסף הוצאה
        </button>
      </Card>
    </div>
  )
}
