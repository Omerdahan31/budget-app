import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import { SAVINGS_TYPES } from '../../lib/constants'
import { formatNIS } from '../../lib/calculations'
import type { SavingsAccount } from '../../lib/types'

interface Props {
  account: SavingsAccount
  onUpdateBalance: () => void
  onEdit: () => void
  onDelete: () => void
}

export function SavingCard({ account, onUpdateBalance, onEdit, onDelete }: Props) {
  const { name, type, provider, monthly_employee, monthly_employer, current_balance } = account
  const typeDef = SAVINGS_TYPES[type]
  const totalMonthly = monthly_employee + monthly_employer

  return (
    <div className="glass-card rounded-2xl p-4 mb-3">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${typeDef.color}18`, color: typeDef.color }}
          >
            {typeDef.icon}
          </span>
          <div>
            <div className="font-semibold text-sm">{name}</div>
            {provider && <div className="text-xs text-text2">{provider}</div>}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onEdit}
            className="w-7 h-7 flex items-center justify-center text-text3 hover:text-accent rounded-lg hover:bg-accent/10 transition-colors"
          >
            <PencilSimpleIcon size={14} />
          </button>
          <button
            onClick={onDelete}
            className="w-7 h-7 flex items-center justify-center text-text3 hover:text-danger rounded-lg hover:bg-danger/10 transition-colors"
          >
            <TrashIcon size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-xl font-bold" dir="ltr">
            {formatNIS(current_balance)}
          </div>
          {totalMonthly > 0 && (
            <div className="text-xs text-text2 mt-0.5">
              הפקדה חודשית:{' '}
              <span dir="ltr" className="font-medium">
                {formatNIS(totalMonthly)}
              </span>
              {monthly_employer > 0 && (
                <span className="text-text3">
                  {' '}(עובד {formatNIS(monthly_employee)} + מעסיק {formatNIS(monthly_employer)})
                </span>
              )}
            </div>
          )}
        </div>
        <button
          onClick={onUpdateBalance}
          className="text-xs font-medium text-accent px-3 py-1.5 rounded-xl bg-accent/10 hover:bg-accent/20 transition-colors"
        >
          עדכן יתרה
        </button>
      </div>

      {/* Type badge */}
      <div className="mt-2">
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
          style={{ backgroundColor: `${typeDef.color}15`, color: typeDef.color }}
        >
          {typeDef.name}
        </span>
      </div>
    </div>
  )
}
