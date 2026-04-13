import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { getCurrentMonth } from '../lib/calculations'
import { DEFAULT_BUDGETS } from '../lib/constants'
import type { UserSettings, CategoryKey } from '../lib/types'

export function useSettings(userId: string | undefined) {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [loading, setLoading] = useState(true)

  // Fetch settings on mount
  useEffect(() => {
    if (!userId) return
    fetchSettings()
  }, [userId])

  async function fetchSettings() {
    if (!userId) return
    const { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) {
      console.error('Error fetching settings:', error)
      setLoading(false)
      return
    }

    // Check if month has changed
    const currentMonth = getCurrentMonth()
    if (data.current_month !== currentMonth) {
      const { data: updated } = await supabase
        .from('user_settings')
        .update({ current_month: currentMonth, updated_at: new Date().toISOString() })
        .eq('user_id', userId)
        .select()
        .single()

      setSettings(updated as UserSettings)
    } else {
      setSettings(data as UserSettings)
    }
    setLoading(false)
  }

  const updateSettings = useCallback(async (updates: Partial<Pick<UserSettings, 'salary_raised' | 'mc_frozen' | 'budgets'>>) => {
    if (!userId || !settings) return

    // Optimistic update
    const optimistic = { ...settings, ...updates, updated_at: new Date().toISOString() }
    setSettings(optimistic)

    const { error } = await supabase
      .from('user_settings')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', userId)

    if (error) {
      console.error('Error updating settings:', error)
      // Revert on error
      setSettings(settings)
    }
  }, [userId, settings])

  const updateBudget = useCallback(async (category: CategoryKey, amount: number) => {
    if (!settings) return
    const newBudgets = { ...settings.budgets, [category]: amount }
    await updateSettings({ budgets: newBudgets })
  }, [settings, updateSettings])

  const resetBudgets = useCallback(async () => {
    await updateSettings({ budgets: DEFAULT_BUDGETS })
  }, [updateSettings])

  return {
    settings,
    loading,
    updateSettings,
    updateBudget,
    resetBudgets,
  }
}
