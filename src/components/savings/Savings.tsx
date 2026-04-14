import { useState } from 'react'
import { PlusIcon, ArrowClockwiseIcon } from '@phosphor-icons/react'
import { SavingCard } from './SavingCard'
import { StockCard } from './StockCard'
import { AddSavingModal } from './AddSavingModal'
import { AddStockModal } from './AddStockModal'
import { UpdateBalanceModal } from './UpdateBalanceModal'
import { PayslipUpload } from './PayslipUpload'
import { GrowthChart } from './GrowthChart'
import { useExchangeRate } from '../../hooks/useExchangeRate'
import {
  formatNIS,
  getTotalSavings,
  getTotalMonthlyContributions,
  getStockPortfolioValue,
  getStockPnL,
  getCurrentMonth,
} from '../../lib/calculations'
import type {
  SavingsAccount,
  SavingsSnapshot,
  StockHolding,
  SavingsType,
} from '../../lib/types'

type NewAccount = Omit<SavingsAccount, 'id' | 'user_id' | 'account_key' | 'created_at' | 'updated_at'>
type NewHolding = Omit<StockHolding, 'id' | 'user_id' | 'created_at' | 'updated_at'>

interface Props {
  accounts: SavingsAccount[]
  snapshots: SavingsSnapshot[]
  holdings: StockHolding[]
  loading: boolean
  onAddAccount: (a: NewAccount) => Promise<void>
  onUpdateAccount: (id: string, updates: Partial<SavingsAccount>) => Promise<void>
  onDeleteAccount: (id: string) => Promise<void>
  onUpdateBalance: (key: string, balance: number, month: string) => Promise<void>
  onAddHolding: (h: NewHolding) => Promise<void>
  onDeleteHolding: (id: string) => Promise<void>
  hideSummary?: boolean
}

type ActiveTab = 'managed' | 'private'
type ModalType = 'addSaving' | 'addStock' | 'updateBalance' | null

export function Savings({
  accounts,
  snapshots,
  holdings,
  loading,
  onAddAccount,
  onUpdateAccount,
  onDeleteAccount,
  onUpdateBalance,
  onAddHolding,
  onDeleteHolding,
  hideSummary,
}: Props) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('managed')
  const [modal, setModal] = useState<ModalType>(null)
  const [editAccount, setEditAccount] = useState<SavingsAccount | null>(null)
  const [selectedAccountKey, setSelectedAccountKey] = useState<string | null>(null)
  const { usdIlsRate } = useExchangeRate()

  const totalSavings = getTotalSavings(accounts)
  const monthlyContribs = getTotalMonthlyContributions(accounts)
  const portfolioValue = getStockPortfolioValue(holdings, usdIlsRate)
  const portfolioPnL = getStockPnL(holdings, usdIlsRate)
  const currentMonth = getCurrentMonth()

  const updatedThisMonth = snapshots.some(s => s.month === currentMonth)
  const needsUpdate = accounts.length > 0 && !updatedThisMonth

  async function handlePayslipConfirm(newAccounts: NewAccount[]) {
    for (const a of newAccounts) {
      await onAddAccount(a)
    }
  }

  async function handleEditSave(updates: NewAccount) {
    if (!editAccount) return
    await onUpdateAccount(editAccount.id, updates)
    setEditAccount(null)
  }

  function openUpdateBalance(accountKey?: string) {
    setSelectedAccountKey(accountKey ?? null)
    setModal('updateBalance')
  }

  const accountsToUpdate = selectedAccountKey
    ? accounts.filter(a => a.account_key === selectedAccountKey)
    : accounts

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-7 h-7 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const hasAnyData = accounts.length > 0 || holdings.length > 0

  return (
    <div className={hideSummary ? "px-2" : "p-4"}>
      {/* Summary card — shown when there's data */}
      {hasAnyData && !hideSummary && (
        <div className="glass-card rounded-2xl p-4 mb-4">
          <div className="grid grid-cols-2 gap-4">
            {totalSavings > 0 && (
              <div>
                <div className="text-xs text-text2 mb-0.5">השקעות מנוהלות</div>
                <div className="text-xl font-bold" dir="ltr">{formatNIS(totalSavings)}</div>
              </div>
            )}
            {monthlyContribs > 0 && (
              <div>
                <div className="text-xs text-text2 mb-0.5">הפקדה חודשית</div>
                <div className="text-lg font-semibold text-success" dir="ltr">+{formatNIS(monthlyContribs)}</div>
              </div>
            )}
            {portfolioValue > 0 && (
              <div>
                <div className="text-xs text-text2 mb-0.5">השקעות פרטיות</div>
                <div className="text-xl font-bold" dir="ltr">{formatNIS(portfolioValue)}</div>
              </div>
            )}
            {portfolioValue > 0 && portfolioPnL !== 0 && (
              <div>
                <div className="text-xs text-text2 mb-0.5">רווח/הפסד</div>
                <div className={`text-lg font-semibold ${portfolioPnL >= 0 ? 'text-success' : 'text-danger'}`} dir="ltr">
                  {portfolioPnL >= 0 ? '+' : ''}{formatNIS(portfolioPnL)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab switcher */}
      {!hideSummary && (
      <div className="flex bg-card2 rounded-xl p-1 mb-4 border border-border/50">
        <button
          onClick={() => setActiveTab('managed')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
            activeTab === 'managed'
              ? 'bg-white text-text shadow-sm'
              : 'text-text2 hover:text-text'
          }`}
        >
          השקעות מנוהלות
        </button>
        <button
          onClick={() => setActiveTab('private')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
            activeTab === 'private'
              ? 'bg-white text-text shadow-sm'
              : 'text-text2 hover:text-text'
          }`}
        >
          השקעות פרטיות
        </button>
      </div>
      )}

      {/* ── Tab: השקעות מנוהלות ─────────────────────────────────── */}
      {(activeTab === 'managed' || hideSummary) && (
        <div className={hideSummary ? "mb-8 pb-4 border-b border-border/40" : ""}>
          {accounts.length === 0 ? (
            <div className="space-y-4">
              <div className="text-center pt-2 pb-1">
                <div className="text-sm text-text2">
                  העלה תלוש שכר לייבוא קופות, או הוסף ידנית
                </div>
              </div>
              <PayslipUpload onConfirm={handlePayslipConfirm} />
              <div className="text-center">
                <span className="text-xs text-text2">או</span>
              </div>
              <button
                onClick={() => setModal('addSaving')}
                className="w-full py-3.5 rounded-[1.25rem] bg-white/90 shadow-sm border border-border/80 text-accent text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-white transition-all active:scale-95"
              >
                <PlusIcon size={16} />
                הוסף קופה ידנית
              </button>
            </div>
          ) : (
            <div>
              {/* Monthly update banner */}
              {needsUpdate && (
                <button
                  onClick={() => openUpdateBalance()}
                  className="w-full mb-4 py-2.5 px-4 rounded-xl bg-warning/10 border border-warning/30 text-warning text-sm font-medium flex items-center gap-2"
                >
                  <ArrowClockwiseIcon size={16} />
                  עדכן יתרות לחודש הנוכחי
                </button>
              )}

              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-text2">קופות חיסכון</h2>
                <button
                  onClick={() => setModal('addSaving')}
                  className="text-xs text-accent flex items-center gap-1"
                >
                  <PlusIcon size={12} />
                  הוסף
                </button>
              </div>

              {accounts.map(a => (
                <SavingCard
                  key={a.id}
                  account={a}
                  onUpdateBalance={() => openUpdateBalance(a.account_key)}
                  onEdit={() => {
                    setEditAccount(a)
                    setModal('addSaving')
                  }}
                  onDelete={() => onDeleteAccount(a.id)}
                />
              ))}

              {/* Payslip re-upload */}
              <div className="mt-4 mb-2">
                <details className="group">
                  <summary className="text-xs text-text3 cursor-pointer select-none list-none flex items-center gap-1">
                    <span className="group-open:rotate-90 transition-transform">›</span>
                    ייבא תלוש שכר
                  </summary>
                  <div className="mt-2">
                    <PayslipUpload onConfirm={handlePayslipConfirm} />
                  </div>
                </details>
              </div>

              <GrowthChart accounts={accounts} snapshots={snapshots} />
            </div>
          )}
        </div>
      )}

      {/* ── Tab: השקעות פרטיות ──────────────────────────────────── */}
      {(activeTab === 'private' || hideSummary) && (
        <div className={hideSummary ? "mb-6" : ""}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-text2">תיק מניות</h2>
            <button
              onClick={() => setModal('addStock')}
              className="text-xs text-accent flex items-center gap-1"
            >
              <PlusIcon size={12} />
              הוסף מניה
            </button>
          </div>

          {holdings.length === 0 ? (
            <button
              onClick={() => setModal('addStock')}
              className="w-full py-10 rounded-2xl border border-dashed border-border text-text3 text-sm flex flex-col items-center justify-center gap-2 hover:bg-card2 transition-colors"
            >
              <PlusIcon size={24} />
              הוסף מניה / קרן
            </button>
          ) : (
            holdings.map(h => (
              <StockCard
                key={h.id}
                holding={h}
                usdIlsRate={usdIlsRate}
                onDelete={() => onDeleteHolding(h.id)}
              />
            ))
          )}
        </div>
      )}

      {/* Modals */}
      <AddSavingModal
        open={modal === 'addSaving' && !editAccount}
        onClose={() => setModal(null)}
        onSave={onAddAccount}
      />

      {editAccount && (
        <AddSavingModal
          open={modal === 'addSaving' && !!editAccount}
          onClose={() => { setModal(null); setEditAccount(null) }}
          onSave={handleEditSave}
          title="עריכת קופה"
          initial={{
            name: editAccount.name,
            type: editAccount.type as SavingsType,
            provider: editAccount.provider,
            monthly_employee: editAccount.monthly_employee,
            monthly_employer: editAccount.monthly_employer,
            current_balance: editAccount.current_balance,
            notes: editAccount.notes,
          }}
        />
      )}

      <AddStockModal
        open={modal === 'addStock'}
        onClose={() => setModal(null)}
        onSave={onAddHolding}
      />

      <UpdateBalanceModal
        open={modal === 'updateBalance'}
        onClose={() => { setModal(null); setSelectedAccountKey(null) }}
        accounts={accountsToUpdate}
        onUpdate={onUpdateBalance}
      />
    </div>
  )
}
