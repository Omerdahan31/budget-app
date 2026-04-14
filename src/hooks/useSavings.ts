import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { SavingsAccount, SavingsSnapshot } from '../lib/types'

export function useSavings(userId: string | undefined) {
  const [accounts, setAccounts] = useState<SavingsAccount[]>([])
  const [snapshots, setSnapshots] = useState<SavingsSnapshot[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) {
      setLoading(false)
      return
    }
    async function fetch() {
      const [{ data: accts }, { data: snaps }] = await Promise.all([
        supabase
          .from('savings_accounts')
          .select('*')
          .eq('user_id', userId)
          .order('created_at'),
        supabase
          .from('savings_snapshots')
          .select('*')
          .eq('user_id', userId)
          .order('month'),
      ])
      setAccounts(accts ?? [])
      setSnapshots(snaps ?? [])
      setLoading(false)
    }
    fetch()
  }, [userId])

  const addAccount = useCallback(
    async (account: Omit<SavingsAccount, 'id' | 'user_id' | 'account_key' | 'created_at' | 'updated_at'>) => {
      if (!userId) return
      const account_key = crypto.randomUUID()
      const { data, error } = await supabase
        .from('savings_accounts')
        .insert({ ...account, user_id: userId, account_key })
        .select()
        .single()
      if (!error && data) setAccounts(prev => [...prev, data])
    },
    [userId],
  )

  const updateAccount = useCallback(
    async (id: string, updates: Partial<SavingsAccount>) => {
      const { data, error } = await supabase
        .from('savings_accounts')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      if (!error && data) setAccounts(prev => prev.map(a => (a.id === id ? data : a)))
    },
    [],
  )

  const deleteAccount = useCallback(async (id: string) => {
    await supabase.from('savings_accounts').delete().eq('id', id)
    setAccounts(prev => prev.filter(a => a.id !== id))
  }, [])

  const updateBalance = useCallback(
    async (accountKey: string, balance: number, month: string) => {
      if (!userId) return
      // Upsert snapshot
      await supabase.from('savings_snapshots').upsert(
        { user_id: userId, account_key: accountKey, month, balance },
        { onConflict: 'user_id,account_key,month' },
      )
      // Update current_balance on the account
      const { data } = await supabase
        .from('savings_accounts')
        .update({ current_balance: balance })
        .eq('user_id', userId)
        .eq('account_key', accountKey)
        .select()
        .single()
      if (data) setAccounts(prev => prev.map(a => (a.account_key === accountKey ? data : a)))
      // Update local snapshots
      setSnapshots(prev => {
        const idx = prev.findIndex(
          s => s.user_id === userId && s.account_key === accountKey && s.month === month,
        )
        const snap: SavingsSnapshot = {
          id: prev[idx]?.id ?? '',
          user_id: userId,
          account_key: accountKey,
          month,
          balance,
          created_at: prev[idx]?.created_at ?? new Date().toISOString(),
        }
        return idx >= 0 ? prev.map((s, i) => (i === idx ? snap : s)) : [...prev, snap]
      })
    },
    [userId],
  )

  return { accounts, snapshots, loading, addAccount, updateAccount, deleteAccount, updateBalance }
}
