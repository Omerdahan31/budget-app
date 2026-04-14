import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { StockHolding } from '../lib/types'

export function useStockHoldings(userId: string | undefined) {
  const [holdings, setHoldings] = useState<StockHolding[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) {
      setLoading(false)
      return
    }
    async function fetch() {
      const { data } = await supabase
        .from('stock_holdings')
        .select('*')
        .eq('user_id', userId)
        .order('created_at')
      setHoldings(data ?? [])
      setLoading(false)
    }
    fetch()
  }, [userId])

  const addHolding = useCallback(
    async (holding: Omit<StockHolding, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
      if (!userId) return
      const { data, error } = await supabase
        .from('stock_holdings')
        .insert({ ...holding, user_id: userId })
        .select()
        .single()
      if (!error && data) setHoldings(prev => [...prev, data])
    },
    [userId],
  )

  const updateHolding = useCallback(
    async (id: string, updates: Partial<StockHolding>) => {
      const { data, error } = await supabase
        .from('stock_holdings')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      if (!error && data) setHoldings(prev => prev.map(h => (h.id === id ? data : h)))
    },
    [],
  )

  const deleteHolding = useCallback(async (id: string) => {
    await supabase.from('stock_holdings').delete().eq('id', id)
    setHoldings(prev => prev.filter(h => h.id !== id))
  }, [])

  return { holdings, loading, addHolding, updateHolding, deleteHolding }
}
