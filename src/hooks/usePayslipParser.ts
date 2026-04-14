import { useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { PayslipParseResult } from '../lib/types'

export function usePayslipParser() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PayslipParseResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const parsePayslip = useCallback(async (file: File) => {
    setLoading(true)
    setError(null)
    setResult(null)

    // Convert file to base64 to send as JSON (avoids FormData complexity)
    const buffer = await file.arrayBuffer()
    const uint8 = new Uint8Array(buffer)
    let binary = ''
    for (let i = 0; i < uint8.length; i++) {
      binary += String.fromCharCode(uint8[i])
    }
    const base64 = btoa(binary)

    const { data, error: fnError } = await supabase.functions.invoke('parse-payslip', {
      body: { file: base64, mediaType: file.type || 'image/jpeg', filename: file.name },
    })

    if (fnError || !data) {
      setError('שגיאה בפרסינג התלוש. נסה שוב.')
    } else {
      setResult(data as PayslipParseResult)
    }
    setLoading(false)
  }, [])

  const reset = useCallback(() => {
    setResult(null)
    setError(null)
  }, [])

  return { parsePayslip, loading, result, error, reset }
}
