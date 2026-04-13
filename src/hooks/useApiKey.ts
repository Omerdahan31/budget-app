import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useApiKey(userId: string | undefined) {
  const [hasKey, setHasKey] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) return
    checkKey()
  }, [userId])

  async function checkKey() {
    if (!userId) return
    const { count } = await supabase
      .from('api_keys')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)

    setHasKey((count ?? 0) > 0)
    setLoading(false)
  }

  const generateKey = useCallback(async (): Promise<string | null> => {
    if (!userId) return null

    // Generate a random key
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    const rawKey = Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('')

    // Hash it for storage
    const encoder = new TextEncoder()
    const data = encoder.encode(rawKey)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    const keyHash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('')

    // Delete existing keys
    await supabase.from('api_keys').delete().eq('user_id', userId)

    // Store the hash
    const { error } = await supabase
      .from('api_keys')
      .insert({ user_id: userId, key_hash: keyHash, name: 'Apple Shortcut' })

    if (error) {
      console.error('Error generating API key:', error)
      return null
    }

    setHasKey(true)
    return rawKey // Return the raw key to show to user ONCE
  }, [userId])

  const revokeKey = useCallback(async () => {
    if (!userId) return
    await supabase.from('api_keys').delete().eq('user_id', userId)
    setHasKey(false)
  }, [userId])

  return { hasKey, loading, generateKey, revokeKey }
}
