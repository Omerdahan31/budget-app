import { useState, useCallback } from 'react'
import { IconContext } from '@phosphor-icons/react'
import { useAuth } from './hooks/useAuth'
import { useSettings } from './hooks/useSettings'
import { useTransactions } from './hooks/useTransactions'
import { useDebts } from './hooks/useDebts'
import { useToast } from './hooks/useToast'
import { useStreaks } from './hooks/useStreaks'
import { useApiKey } from './hooks/useApiKey'
import { useSavings } from './hooks/useSavings'
import { useStockHoldings } from './hooks/useStockHoldings'
import { useExchangeRate } from './hooks/useExchangeRate'
import { STREAK_MESSAGES, STREAK_ICONS } from './lib/constants'
import { AuthPage } from './components/auth/AuthPage'
import { Onboarding } from './components/onboarding/Onboarding'
import { Header } from './components/layout/Header'
import { TabBar, type AppTabKey } from './components/layout/TabBar'
import { Dashboard } from './components/dashboard/Dashboard'
import { EditBudgetsModal } from './components/dashboard/EditBudgetsModal'
import { AddExpense } from './components/add-expense/AddExpense'
import { History } from './components/history/History'
import { Wealth } from './components/wealth/Wealth'
import { Settings } from './components/settings/Settings'
import { ToastContainer } from './components/ui/Toast'
import { CelebrationOverlay } from './components/ui/CelebrationOverlay'
import type { CategoryKey, NewTransaction } from './lib/types'

export default function App() {
  const { user, loading: authLoading, signIn, signUp, signInWithGoogle, signOut } = useAuth()
  const { settings, loading: settingsLoading, updateSettings } = useSettings(user?.id)
  const { transactions, loading: txLoading, addTransaction, deleteTransaction, currentMonth } = useTransactions(user?.id)
  const { debts, loading: debtsLoading } = useDebts(user?.id)
  const { toasts, showToast, dismissToast } = useToast()
  const { streak, updateStreak, celebrationMilestone, dismissCelebration } = useStreaks(user?.id)
  const apiKey = useApiKey(user?.id)
  const { accounts, snapshots, loading: savingsLoading, addAccount, updateAccount, deleteAccount, updateBalance } = useSavings(user?.id)
  const { holdings, loading: holdingsLoading, addHolding, deleteHolding } = useStockHoldings(user?.id)
  const { usdIlsRate } = useExchangeRate()
  const [activeTab, setActiveTab] = useState<AppTabKey>('home')
  const [editBudgetsOpen, setEditBudgetsOpen] = useState(false)

  const handleAddTransaction = useCallback(async (tx: NewTransaction) => {
    await addTransaction(tx)
    await updateStreak()
  }, [addTransaction, updateStreak])

  // DEBUG — remove after fixing
  console.log('[App] state:', { user: user?.id, authLoading, settingsLoading, txLoading, debtsLoading, settings: settings ? { onboarding_completed_at: settings.onboarding_completed_at, onboarding_state: (settings as any).onboarding_state } : null })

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
    return <AuthPage onSignIn={signIn} onSignUp={signUp} onSignInWithGoogle={signInWithGoogle} />
  }

  if (settingsLoading || txLoading || debtsLoading || !settings) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-bg">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <div className="text-text2 text-sm">טוען נתונים...</div>
      </div>
    )
  }

  // Onboarding gate — show onboarding for new users who haven't completed it
  // Check if onboarding fields exist (SQL migration ran) and user hasn't completed
  const needsOnboarding = 'onboarding_completed_at' in settings && !settings.onboarding_completed_at
  if (needsOnboarding) {
    return (
      <IconContext.Provider value={{ size: 20, weight: 'duotone' }}>
        <Onboarding
          userId={user.id}
          displayName={settings.display_name}
          onComplete={() => {
            // Force settings reload to pick up onboarding_completed_at
            window.location.reload()
          }}
          onLogin={() => {
            // User clicked "already have account" — they're already logged in,
            // so just reload to check if they completed onboarding before
            window.location.reload()
          }}
          onAddTransaction={async (amount, category, description) => {
            await addTransaction({ amount, category, description, month: currentMonth })
            await updateStreak()
          }}
        />
      </IconContext.Provider>
    )
  }

  return (
    <IconContext.Provider value={{ size: 20, weight: 'duotone' }}>
    <div dir="rtl" className="min-h-screen bg-bg text-text max-w-2xl mx-auto shadow-xl">
      <Header transactions={transactions} settings={settings} streak={streak} onOpenSettings={() => setActiveTab('settings')} />

      <div key={activeTab} className="animate-fade-slide">
        {activeTab === 'home' && (
          <Dashboard
            transactions={transactions}
            settings={settings}
            onEditBudgets={() => setEditBudgetsOpen(true)}
            savingsAccounts={accounts}
            stockHoldings={holdings}
            debts={debts}
            usdIlsRate={usdIlsRate}
          />
        )}

        {activeTab === 'add' && (
          <AddExpense
            currentMonth={currentMonth}
            transactions={transactions}
            settings={settings}
            onAdd={handleAddTransaction}
            onNavigate={() => setActiveTab('home')}
            showToast={showToast}
          />
        )}

        {activeTab === 'spending' && (
          <History transactions={transactions} onDelete={deleteTransaction} />
        )}

        {activeTab === 'together' && (
          <div className="p-8 text-center text-text2 pt-16">
             <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <IconContext.Provider value={{ size: 32, weight: "duotone" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,222.06a8,8,0,0,0,15.23,5.17,80,80,0,0,1,130.48,0,8,8,0,0,0,15.23-5.17A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.47,114.06a95.83,95.83,0,0,0-47.22-64.14,60,60,0,1,0-66.5,0,8,8,0,0,0,10.6,11.84,44,44,0,1,1,61.3,0,8,8,0,0,0,10.6-11.84,80,80,0,0,1,34.82,62.88,8,8,0,0,0,15.23,5.17Z"></path></svg>
                </IconContext.Provider>
             </div>
             <h2 className="text-xl font-bold text-text mb-2 animate-fade-in">ביחד</h2>
             <p className="animate-fade-in text-sm" style={{ animationDelay: '100ms' }}>המרחב המשותף שלכם נבנה ממש עכשיו. בקרוב תוכלו לראות ולהתנהל פה יחד.</p>
          </div>
        )}

        {activeTab === 'wealth' && (
          <Wealth
            accounts={accounts}
            snapshots={snapshots}
            holdings={holdings}
            usdIlsRate={usdIlsRate}
            loading={savingsLoading || holdingsLoading}
            onAddAccount={addAccount}
            onUpdateAccount={updateAccount}
            onDeleteAccount={deleteAccount}
            onUpdateBalance={updateBalance}
            onAddHolding={addHolding}
            onDeleteHolding={deleteHolding}
          />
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

      <TabBar active={activeTab} onChange={setActiveTab} />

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
