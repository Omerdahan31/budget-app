import { useState, useCallback } from 'react'
import { IconContext } from '@phosphor-icons/react'
import { useAuth } from './hooks/useAuth'
import { useSettings } from './hooks/useSettings'
import { useTransactions } from './hooks/useTransactions'
import { useDebts } from './hooks/useDebts'
import { useToast } from './hooks/useToast'
import { useStreaks } from './hooks/useStreaks'
import { useApiKey } from './hooks/useApiKey'
import { STREAK_MESSAGES, STREAK_ICONS } from './lib/constants'
import { AuthPage } from './components/auth/AuthPage'
import { Header } from './components/layout/Header'
import { DrawerMenu } from './components/layout/TabBar'
import { Dashboard } from './components/dashboard/Dashboard'
import { EditBudgetsModal } from './components/dashboard/EditBudgetsModal'
import { AddExpense } from './components/add-expense/AddExpense'
import { History } from './components/history/History'
import { Debts } from './components/debts/Debts'
import { Settings } from './components/settings/Settings'
import { ToastContainer } from './components/ui/Toast'
import { FAB } from './components/ui/FAB'
import { CelebrationOverlay } from './components/ui/CelebrationOverlay'
import type { TabKey, CategoryKey, NewTransaction } from './lib/types'

export default function App() {
  const { user, loading: authLoading, signIn, signUp, signOut } = useAuth()
  const { settings, loading: settingsLoading, updateSettings } = useSettings(user?.id)
  const { transactions, loading: txLoading, addTransaction, deleteTransaction, currentMonth } = useTransactions(user?.id)
  const { debts, loading: debtsLoading } = useDebts(user?.id)
  const { toasts, showToast, dismissToast } = useToast()
  const { streak, updateStreak, celebrationMilestone, dismissCelebration } = useStreaks(user?.id)
  const apiKey = useApiKey(user?.id)
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard')
  const [editBudgetsOpen, setEditBudgetsOpen] = useState(false)

  const handleAddTransaction = useCallback(async (tx: NewTransaction) => {
    await addTransaction(tx)
    await updateStreak()
  }, [addTransaction, updateStreak])

  // Auth loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-bg">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <div className="text-text2 text-sm">טוען...</div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage onSignIn={signIn} onSignUp={signUp} />
  }

  if (settingsLoading || txLoading || debtsLoading || !settings) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-bg">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <div className="text-text2 text-sm">טוען נתונים...</div>
      </div>
    )
  }

  return (
    <IconContext.Provider value={{ size: 20, weight: 'duotone' }}>
    <div dir="rtl" className="min-h-screen bg-bg text-text max-w-2xl mx-auto shadow-xl">
      <Header transactions={transactions} settings={settings} streak={streak} />

      <div key={activeTab} className="animate-fade-slide">
        {activeTab === 'dashboard' && (
          <Dashboard
            transactions={transactions}
            settings={settings}
            onEditBudgets={() => setEditBudgetsOpen(true)}
          />
        )}

        {activeTab === 'add' && (
          <AddExpense
            currentMonth={currentMonth}
            transactions={transactions}
            settings={settings}
            onAdd={handleAddTransaction}
            onNavigate={setActiveTab}
            showToast={showToast}
          />
        )}

        {activeTab === 'history' && (
          <History transactions={transactions} onDelete={deleteTransaction} />
        )}

        {activeTab === 'debts' && (
          <Debts debts={debts} settings={settings} />
        )}

        {activeTab === 'settings' && (
          <Settings
            settings={settings}
            streak={streak}
            onUpdateSettings={updateSettings}
            onSignOut={signOut}
            apiKey={apiKey}
            supabaseUrl={import.meta.env.VITE_SUPABASE_URL}
          />
        )}
      </div>

      <FAB onClick={() => setActiveTab('add')} visible={activeTab !== 'add'} />

      <DrawerMenu
        active={activeTab}
        onChange={setActiveTab}
        streak={streak}
        onSignOut={signOut}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <CelebrationOverlay
        show={celebrationMilestone !== null}
        message={celebrationMilestone ? (STREAK_MESSAGES[celebrationMilestone] || `${celebrationMilestone} ימים ברצף!`) : ''}
        icon={celebrationMilestone ? STREAK_ICONS[celebrationMilestone] : undefined}
        onDismiss={dismissCelebration}
      />

      <EditBudgetsModal
        open={editBudgetsOpen}
        onClose={() => setEditBudgetsOpen(false)}
        budgets={settings.budgets}
        onSave={(budgets: Record<CategoryKey, number>) => updateSettings({ budgets })}
      />
    </div>
    </IconContext.Provider>
  )
}
