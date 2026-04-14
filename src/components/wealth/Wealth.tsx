import { Savings } from '../savings/Savings'
import { AssetsHero } from './AssetsHero'
import type { SavingsAccount, SavingsSnapshot, StockHolding } from '../../lib/types'

interface Props {
  accounts: SavingsAccount[]
  snapshots: SavingsSnapshot[]
  holdings: StockHolding[]
  usdIlsRate?: number | null
  loading: boolean
  onAddAccount: (a: any) => Promise<void>
  onUpdateAccount: (id: string, updates: any) => Promise<void>
  onDeleteAccount: (id: string) => Promise<void>
  onUpdateBalance: (key: string, balance: number, month: string) => Promise<void>
  onAddHolding: (h: any) => Promise<void>
  onDeleteHolding: (id: string) => Promise<void>
}

export function Wealth(props: Props) {
  if (props.loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-7 h-7 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="pb-8">
      <AssetsHero
        accounts={props.accounts}
        holdings={props.holdings}
        usdIlsRate={props.usdIlsRate}
      />

      <div className="mt-6">
        <Savings
          accounts={props.accounts}
          snapshots={props.snapshots}
          holdings={props.holdings}
          loading={false}
          onAddAccount={props.onAddAccount}
          onUpdateAccount={props.onUpdateAccount}
          onDeleteAccount={props.onDeleteAccount}
          onUpdateBalance={props.onUpdateBalance}
          onAddHolding={props.onAddHolding}
          onDeleteHolding={props.onDeleteHolding}
        />
      </div>
    </div>
  )
}
