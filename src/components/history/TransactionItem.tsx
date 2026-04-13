import { useState, useEffect } from 'react'
import { CATEGORIES } from '../../lib/constants'
import type { Transaction } from '../../lib/types'

interface TransactionItemProps {
  transaction: Transaction
  onDelete: (id: string) => void
}

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const cat = CATEGORIES[transaction.category] || CATEGORIES.other
  const date = new Date(transaction.created_at)
  const timeStr = date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })

  // Auto-reset confirmation after 3 seconds
  useEffect(() => {
    if (!confirmDelete) return
    const timer = setTimeout(() => setConfirmDelete(false), 3000)
    return () => clearTimeout(timer)
  }, [confirmDelete])

  function handleDelete() {
    if (confirmDelete) {
      onDelete(transaction.id)
    } else {
      setConfirmDelete(true)
    }
  }

  return (
    <div className="flex justify-between items-center py-3 border-b border-border last:border-b-0">
      <div className="flex items-center gap-2.5">
        <span className="w-8 h-8 flex items-center justify-center bg-card2 rounded-lg text-accent2">
          {cat.icon}
        </span>
        <div>
          <div className="text-sm">{transaction.description || cat.name}</div>
          <div className="text-xs text-text2">{timeStr}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-semibold text-text text-sm" dir="ltr">
          ₪{transaction.amount.toLocaleString()}-
        </span>
        <button
          onClick={handleDelete}
          aria-label={confirmDelete ? 'אשר מחיקה' : 'מחק הוצאה'}
          className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg
            transition-all duration-200 text-sm
            ${confirmDelete
              ? 'bg-danger/15 text-danger font-medium'
              : 'text-text3 hover:text-danger hover:bg-danger/10'
            }`}
        >
          {confirmDelete ? 'מחק?' : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
