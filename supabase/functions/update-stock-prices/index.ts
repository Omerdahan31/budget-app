// Supabase Edge Function: update-stock-prices
// Fetches current prices for all stock_holdings from Yahoo Finance,
// updates current_price + last_price_update in the DB.
//
// Invoke manually: POST /functions/v1/update-stock-prices
// Schedule as cron: daily at 18:00 Israel time (15:00 UTC) via Supabase Dashboard → Edge Functions → Schedules

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SUPABASE_SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

Deno.serve(async (_req) => {
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

  // Get all distinct tickers across all users
  const { data: holdings, error } = await supabase
    .from('stock_holdings')
    .select('ticker')

  if (error || !holdings || holdings.length === 0) {
    return new Response(JSON.stringify({ updated: 0, message: 'No holdings found' }), {
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const tickers = [...new Set(holdings.map((h: { ticker: string }) => h.ticker))]
  let updated = 0
  const errors: string[] = []

  for (const ticker of tickers) {
    try {
      const res = await fetch(
        `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?interval=1d&range=1d`,
        { headers: { 'User-Agent': 'Mozilla/5.0' } },
      )
      if (!res.ok) {
        errors.push(`${ticker}: HTTP ${res.status}`)
        continue
      }
      const data = await res.json()
      const meta = data?.chart?.result?.[0]?.meta
      let price: number | undefined = meta?.regularMarketPrice
      if (!price) {
        errors.push(`${ticker}: price not found`)
        continue
      }

      // Normalize Israeli Agorot (ILA) → ILS (shekels)
      const currency: string = meta?.currency ?? ''
      if (currency === 'ILA' || currency === 'ILa') {
        price = price / 100
      }

      const { error: updateError } = await supabase
        .from('stock_holdings')
        .update({ current_price: price, last_price_update: new Date().toISOString() })
        .eq('ticker', ticker)

      if (!updateError) updated++
      else errors.push(`${ticker}: ${updateError.message}`)
    } catch (e) {
      errors.push(`${ticker}: ${e instanceof Error ? e.message : 'unknown'}`)
    }
  }

  return new Response(
    JSON.stringify({ updated, total: tickers.length, errors }),
    { headers: { 'Content-Type': 'application/json' } },
  )
})
