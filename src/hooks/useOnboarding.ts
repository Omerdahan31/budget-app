import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { OnboardingState, OnboardingMode, Intent, OnboardingPath } from '../lib/types'

interface OnboardingProfile {
  displayName?: string
  salary?: number
  partnerName?: string
  partnerSalary?: number
  numChildren?: number
  goalType?: string
  goalAmount?: number
}

interface OnboardingData {
  state: OnboardingState
  mode: OnboardingMode | null
  intent: Intent | null
  profile: OnboardingProfile
  path: OnboardingPath | null
  isComplete: boolean
  loading: boolean
}

interface OnboardingActions {
  setMode: (mode: OnboardingMode) => Promise<void>
  setIntent: (intent: Intent) => Promise<void>
  setProfile: (profile: OnboardingProfile) => Promise<void>
  setPath: (path: OnboardingPath) => Promise<void>
  advanceTo: (state: OnboardingState) => Promise<void>
  completeOnboarding: () => Promise<void>
}

export function useOnboarding(userId: string | undefined): OnboardingData & OnboardingActions {
  const [state, setState] = useState<OnboardingState>('welcome')
  const [mode, setModeState] = useState<OnboardingMode | null>(null)
  const [intent, setIntentState] = useState<Intent | null>(null)
  const [profile, setProfileState] = useState<OnboardingProfile>({})
  const [path, setPathState] = useState<OnboardingPath | null>(null)
  const [isComplete, setIsComplete] = useState(false)
  const [loading, setLoading] = useState(true)

  // Load onboarding state from DB
  useEffect(() => {
    if (!userId) return
    loadState()
  }, [userId])

  async function loadState() {
    if (!userId) return

    const { data, error } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error || !data) {
      console.error('useOnboarding: failed to load settings', error)
      setLoading(false)
      return
    }

    // If onboarding fields don't exist yet (migration not run), use defaults
    if (!('onboarding_state' in data)) {
      setLoading(false)
      return
    }

    setState((data.onboarding_state as OnboardingState) || 'welcome')
    setModeState(data.onboarding_mode as OnboardingMode | null)
    setIntentState(data.intent as Intent | null)
    setProfileState({
      displayName: data.display_name ?? undefined,
      salary: data.salary_amount ?? undefined,
      partnerName: data.partner_name ?? undefined,
      partnerSalary: data.partner_salary ?? undefined,
      numChildren: data.num_children ?? undefined,
      goalType: data.savings_goal_type ?? undefined,
      goalAmount: data.savings_goal_amount ?? undefined,
    })
    setIsComplete(data.onboarding_completed_at !== null)
    setLoading(false)
  }

  // Persist a partial update to user_settings
  async function persist(updates: Record<string, unknown>) {
    if (!userId) return
    await supabase
      .from('user_settings')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
  }

  const setMode = useCallback(async (m: OnboardingMode) => {
    setModeState(m)
    setState('mode_selected')
    await persist({ onboarding_mode: m, onboarding_state: 'mode_selected' })
  }, [userId])

  const setIntent = useCallback(async (i: Intent) => {
    setIntentState(i)
    setState('intent_set')
    await persist({ intent: i, onboarding_state: 'intent_set' })
  }, [userId])

  const setProfile = useCallback(async (p: OnboardingProfile) => {
    const merged = { ...profile, ...p }
    setProfileState(merged)
    setState('profile_done')
    await persist({
      onboarding_state: 'profile_done',
      display_name: merged.displayName ?? null,
      salary_amount: merged.salary ?? null,
      partner_name: merged.partnerName ?? null,
      partner_salary: merged.partnerSalary ?? null,
      num_children: merged.numChildren ?? 0,
      savings_goal_type: merged.goalType ?? null,
      savings_goal_amount: merged.goalAmount ?? null,
    })
  }, [userId, profile])

  const setPath = useCallback(async (p: OnboardingPath) => {
    setPathState(p)
    setState('path_chosen')
    await persist({ onboarding_state: 'path_chosen' })
  }, [userId])

  const advanceTo = useCallback(async (s: OnboardingState) => {
    setState(s)
    await persist({ onboarding_state: s })
  }, [userId])

  const completeOnboarding = useCallback(async () => {
    const now = new Date().toISOString()
    setState('completed')
    setIsComplete(true)
    await persist({ onboarding_state: 'completed', onboarding_completed_at: now })
  }, [userId])

  return {
    state,
    mode,
    intent,
    profile,
    path,
    isComplete,
    loading,
    setMode,
    setIntent,
    setProfile,
    setPath,
    advanceTo,
    completeOnboarding,
  }
}
