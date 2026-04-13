import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { getTodayDateIsrael, getYesterdayDateIsrael } from '../lib/calculations'
import { STREAK_MILESTONES } from '../lib/constants'
import type { UserStreak } from '../lib/types'

export function useStreaks(userId: string | undefined) {
  const [streak, setStreak] = useState<UserStreak | null>(null)
  const [loading, setLoading] = useState(true)
  const [celebrationMilestone, setCelebrationMilestone] = useState<number | null>(null)

  useEffect(() => {
    if (!userId) return
    fetchStreak()
  }, [userId])

  async function fetchStreak() {
    if (!userId) return

    const { data, error } = await supabase
      .from('user_streaks')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) {
      // If no streak row exists, create one
      if (error.code === 'PGRST116') {
        const { data: created } = await supabase
          .from('user_streaks')
          .insert({ user_id: userId })
          .select()
          .single()
        if (created) setStreak(created as UserStreak)
      } else {
        console.error('Error fetching streak:', error)
      }
    } else {
      setStreak(data as UserStreak)
    }
    setLoading(false)
  }

  const updateStreak = useCallback(async () => {
    if (!userId || !streak) return

    const today = getTodayDateIsrael()
    const yesterday = getYesterdayDateIsrael()

    // Already logged today
    if (streak.last_logged_date === today) return

    let newStreak: number
    if (streak.last_logged_date === yesterday) {
      newStreak = streak.current_streak + 1
    } else {
      newStreak = 1
    }

    const longestStreak = Math.max(streak.longest_streak, newStreak)
    const totalDaysLogged = streak.total_days_logged + 1

    // Optimistic update
    const updated: UserStreak = {
      ...streak,
      current_streak: newStreak,
      longest_streak: longestStreak,
      last_logged_date: today,
      total_days_logged: totalDaysLogged,
      updated_at: new Date().toISOString(),
    }
    setStreak(updated)

    // Check if we hit a milestone
    const milestone = STREAK_MILESTONES.find(m => newStreak === m)
    if (milestone) {
      setCelebrationMilestone(milestone)
    }

    // Persist to Supabase
    const { error } = await supabase
      .from('user_streaks')
      .update({
        current_streak: newStreak,
        longest_streak: longestStreak,
        last_logged_date: today,
        total_days_logged: totalDaysLogged,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)

    if (error) {
      console.error('Error updating streak:', error)
      setStreak(streak) // Revert
    }
  }, [userId, streak])

  const dismissCelebration = useCallback(() => {
    setCelebrationMilestone(null)
  }, [])

  return {
    streak,
    loading,
    updateStreak,
    celebrationMilestone,
    dismissCelebration,
  }
}
