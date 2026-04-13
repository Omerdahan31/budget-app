import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Debt } from '../lib/types'

export function useDebts(userId: string | undefined) {
  const [debts, setDebts] = useState<Debt[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) return
    fetchDebts()
  }, [userId])

  async function fetchDebts() {
    if (!userId) return

    const { data, error } = await supabase
      .from('debts')
      .select('*')
      .eq('user_id', userId)
      .order('interest_rate', { ascending: false })

    if (error) {
      console.error('Error fetching debts:', error)
    } else {
      setDebts(data as Debt[])
    }
    setLoading(false)
  }

  const updateDebt = useCallback(async (
    debtKey: string,
    updates: Partial<Pick<Debt, 'remaining_amount' | 'payments_left' | 'monthly_payment'>>,
  ) => {
    if (!userId) return

    // Optimistic update
    setDebts(prev =>
      prev.map(d => (d.debt_key === debtKey ? { ...d, ...updates } : d))
    )

    const { error } = await supabase
      .from('debts')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('debt_key', debtKey)

    if (error) {
      console.error('Error updating debt:', error)
      fetchDebts() // Refetch on error
    }
  }, [userId])

  return { debts, loading, updateDebt, refetch: fetchDebts }
}
