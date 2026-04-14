// Supabase Edge Function: search-stocks
// Proxies Yahoo Finance search to avoid CORS issues in the browser.
// POST /functions/v1/search-stocks with body { q: string }
// Returns { results: StockSearchResult[], usd_ils_rate: number | null }
//
// Special mode: POST with body { rate_only: true }
// Returns { usd_ils_rate: number | null } — used by useExchangeRate hook
//
// JWT verification is handled at the infrastructure level by Supabase.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

/** Fetch the current USD/ILS exchange rate from Yahoo Finance. */
async function fetchUsdIlsRate(): Promise<number | null> {
  try {
    const res = await fetch(
      'https://query1.finance.yahoo.com/v8/finance/chart/USDILS%3DX?interval=1d&range=1d',
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
    )
    if (!res.ok) return null
    const data = await res.json()
    return data?.chart?.result?.[0]?.meta?.regularMarketPrice ?? null
  } catch {
    return null
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const body = await req.json().catch(() => ({}))

  // ── Rate-only mode ──────────────────────────────────────────────
  if (body?.rate_only) {
    const usd_ils_rate = await fetchUsdIlsRate()
    return new Response(JSON.stringify({ usd_ils_rate }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  // ── Stock search mode ───────────────────────────────────────────
  const q = body?.q
  if (!q || typeof q !== 'string' || q.trim().length < 2) {
    return new Response(JSON.stringify({ results: [], usd_ils_rate: null }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  // Step 1: Search Yahoo Finance for matching tickers + fetch rate in parallel
  const [searchRes, usd_ils_rate] = await Promise.all([
    fetch(
      `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q.trim())}&quotesCount=10&enableFuzzyQuery=true`,
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
    ).catch(() => null),
    fetchUsdIlsRate(),
  ])

  if (!searchRes?.ok) {
    return new Response(JSON.stringify({ results: [], usd_ils_rate }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const searchData = await searchRes.json().catch(() => ({}))
  type YahooQuote = { symbol: string; quoteType: string; longname?: string; shortname?: string; exchDisp?: string; exchange?: string }
  const quotes: YahooQuote[] = (searchData.quotes ?? [])
    .filter((q: YahooQuote) => ['EQUITY', 'ETF', 'MUTUALFUND'].includes(q.quoteType))
    .slice(0, 6)

  if (quotes.length === 0) {
    return new Response(JSON.stringify({ results: [], usd_ils_rate }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  // Step 2: Fetch current price for each result in parallel
  const results = await Promise.all(
    quotes.map(async (quote) => {
      try {
        const priceRes = await fetch(
          `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(quote.symbol)}?interval=1d&range=1d`,
          { headers: { 'User-Agent': 'Mozilla/5.0' } },
        )
        const priceData = await priceRes.json()
        const meta = priceData?.chart?.result?.[0]?.meta
        let price: number = meta?.regularMarketPrice ?? 0
        let currency: string = meta?.currency ?? 'USD'

        // Normalize Israeli Agorot (ILA) → ILS (shekels)
        if (currency === 'ILA' || currency === 'ILa') {
          price = price / 100
          currency = 'ILS'
        }

        return {
          ticker: quote.symbol,
          name: quote.longname || quote.shortname || quote.symbol,
          exchange: quote.exchDisp || quote.exchange || '',
          current_price: price,
          currency,
        }
      } catch {
        return {
          ticker: quote.symbol,
          name: quote.longname || quote.shortname || quote.symbol,
          exchange: quote.exchDisp || quote.exchange || '',
          current_price: 0,
          currency: 'USD',
        }
      }
    }),
  )

  return new Response(JSON.stringify({ results, usd_ils_rate }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
