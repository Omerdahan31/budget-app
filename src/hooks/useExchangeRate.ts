import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

/**
 * Fetches the current USD/ILS exchange rate via the search-stocks edge function.
 * Called once on mount; result is cached for the session.
 */
export function useExchangeRate() {
  const [usdIlsRate, setUsdIlsRate] = useState<number | null>(null)

  useEffect(() => {
    supabase.functions
      .invoke('search-stocks', { body: { rate_only: true } })
      .then(({ data }) => {
        if (data?.usd_ils_rate) setUsdIlsRate(data.usd_ils_rate)
      })
      .catch(() => {})
  }, [])

  return { usdIlsRate }
}
