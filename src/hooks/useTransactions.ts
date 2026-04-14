import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { getCurrentMonth } from '../lib/calculations'
import type { Transaction, NewTransaction } from '../lib/types'

export function useTransactions(userId: string | undefined) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const currentMonth = getCurrentMonth()

  // Fetch transactions for current month
  useEffect(() => {
    if (!userId) return
    fetchTransactions()
    const cleanup = subscribeToChanges()
    return cleanup
  }, [userId])

  async function fetchTransactions() {
    if (!userId) return

    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .eq('month', currentMonth)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching transactions:', error)
    } else {
      setTransactions(data as Transaction[])
    }
    setLoading(false)
  }

  function subscribeToChanges() {
    const channel = supabase
      .channel('transactions_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'transactions',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newTx = payload.new as Transaction
            if (newTx.month === currentMonth) {
              setTransactions(prev => [newTx, ...prev])
            }
          } else if (payload.eventType === 'DELETE') {
            const oldTx = payload.old as { id: string }
            setTransactions(prev => prev.filter(tx => tx.id !== oldTx.id))
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }

  const addTransaction = useCallback(async (tx: NewTransaction) => {
    if (!userId) return

    const newTx: Omit<Transaction, 'id' | 'created_at'> = {
      user_id: userId,
      amount: tx.amount,
      category: tx.category,
      description: tx.description,
      month: currentMonth,
      ownership: 'personal',
      household_id: null,
    }

    // Optimistic update
    const optimisticTx: Transaction = {
      ...newTx,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    }
    setTransactions(prev => [optimisticTx, ...prev])

    const { data, error } = await supabase
      .from('transactions')
      .insert(newTx)
      .select()
      .single()

    if (error) {
      console.error('Error adding transaction:', error)
      // Revert optimistic update
      setTransactions(prev => prev.filter(t => t.id !== optimisticTx.id))
      throw error
    }

    // Replace optimistic with real data
    setTransactions(prev =>
      prev.map(t => (t.id === optimisticTx.id ? (data as Transaction) : t))
    )
  }, [userId, currentMonth])

  const deleteTransaction = useCallback(async (id: string) => {
    // Optimistic delete
    const prev = transactions
    setTransactions(txs => txs.filter(t => t.id !== id))

    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting transaction:', error)
      setTransactions(prev)
    }
  }, [transactions])

  return {
    transactions,
    loading,
    addTransaction,
    deleteTransaction,
    currentMonth,
  }
}
