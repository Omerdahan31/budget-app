import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'
import type { StockSearchResult } from '../lib/types'

export function useStockSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<StockSearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!query.trim() || query.trim().length < 2) {
      setResults([])
      setSearching(false)
      return
    }

    setSearching(true)
    debounceRef.current = setTimeout(async () => {
      try {
        const { data, error } = await supabase.functions.invoke('search-stocks', {
          body: { q: query.trim() },
        })
        if (!error && data?.results) {
          setResults(data.results as StockSearchResult[])
        } else {
          setResults([])
        }
      } catch {
        setResults([])
      } finally {
        setSearching(false)
      }
    }, 400)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  function reset() {
    setQuery('')
    setResults([])
    setSearching(false)
  }

  return { query, setQuery, results, searching, reset }
}
