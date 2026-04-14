import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { AuthState } from '../lib/types'

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>({ user: null, loading: true })

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuth({
        user: session?.user
          ? { id: session.user.id, email: session.user.email ?? '' }
          : null,
        loading: false,
      })
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuth({
        user: session?.user
          ? { id: session.user.id, email: session.user.email ?? '' }
          : null,
        loading: false,
      })
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signUp(email: string, password: string, displayName?: string) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: displayName ? { data: { full_name: displayName } } : undefined,
    })
    if (error) throw error
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) throw error
  }

  async function signInWithApple() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'apple',
      options: { redirectTo: window.location.origin },
    })
    if (error) throw error
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  return { ...auth, signUp, signIn, signInWithGoogle, signInWithApple, signOut }
}
