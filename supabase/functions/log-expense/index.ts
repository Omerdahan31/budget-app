// Supabase Edge Function: log-expense
// Called by Apple Shortcuts after Apple Pay transaction
//
// POST /functions/v1/log-expense
// Headers: x-api-key: <user's personal API key>
// Body: { "amount": 60, "merchant": "אלוף", "category": "dining", "description": "optional" }

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SUPABASE_SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

// Merchant name → category mapping
const MERCHANT_RULES: [RegExp, string][] = [
  // Supermarkets / Food
  [/סופר|מרקט|שופרסל|רמי לוי|מגה|יוני|יודה|בטי|סייפוויי|ברקת|ירקני|פירות/i, 'food'],
  [/am:pm|אי\.אם|pm|AM.PM/i, 'food'],
  // Restaurants / Dining
  [/מסעד|פיצה|שווארמ|פלאפל|בורקס|סביח|קפה|בר |WOLT|wolt|אלוף|בשר|סושי|המבורגר/i, 'dining'],
  [/cafe|restaurant|pizza/i, 'dining'],
  // Energy / Gas
  [/דלק|סונול|פז |דור אלון|אלון|סד"ש|Ten|ten/i, 'energy'],
  // Subscriptions
  [/APPLE|GOOGLE|SPOTIFY|NETFLIX|ADOBE|spotify|apple/i, 'subs'],
  // Entertainment
  [/כרטיס|אירוע|הופע|סרט|Yes Planet/i, 'fun'],
]

function guessCategory(merchant: string): string {
  for (const [pattern, category] of MERCHANT_RULES) {
    if (pattern.test(merchant)) return category
  }
  return 'other'
}

function getCurrentMonth(): string {
  const now = new Date()
  // Israel timezone
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: 'numeric',
  })
  const parts = formatter.formatToParts(now)
  const year = parts.find(p => p.type === 'year')!.value
  const month = parseInt(parts.find(p => p.type === 'month')!.value) - 1
  return `${year}-${month}`
}

Deno.serve(async (req) => {
  // CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, x-api-key',
      },
    })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'POST only' }), { status: 405 })
  }

  // Authenticate via API key
  const apiKey = req.headers.get('x-api-key')
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Missing x-api-key header' }), { status: 401 })
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

  // Hash the key and look it up
  const encoder = new TextEncoder()
  const data = encoder.encode(apiKey)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const keyHash = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('')

  const { data: keyRow, error: keyError } = await supabase
    .from('api_keys')
    .select('user_id')
    .eq('key_hash', keyHash)
    .single()

  if (keyError || !keyRow) {
    return new Response(JSON.stringify({ error: 'Invalid API key' }), { status: 401 })
  }

  const userId = keyRow.user_id

  // Update last_used_at
  await supabase
    .from('api_keys')
    .update({ last_used_at: new Date().toISOString() })
    .eq('key_hash', keyHash)

  // Parse body
  let body: { amount?: number; merchant?: string; category?: string; description?: string }
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 })
  }

  const amount = typeof body.amount === 'number' ? body.amount : parseFloat(String(body.amount || '0'))
  if (!amount || amount <= 0) {
    return new Response(JSON.stringify({ error: 'Invalid amount' }), { status: 400 })
  }

  // Determine category: explicit > auto-detect from merchant > 'other'
  const validCategories = ['food', 'dining', 'fun', 'subs', 'energy', 'other']
  let category = body.category && validCategories.includes(body.category)
    ? body.category
    : body.merchant
      ? guessCategory(body.merchant)
      : 'other'

  const description = body.description || body.merchant || ''
  const month = getCurrentMonth()

  // Insert transaction
  const { data: tx, error: insertError } = await supabase
    .from('transactions')
    .insert({
      user_id: userId,
      amount,
      category,
      description,
      month,
    })
    .select()
    .single()

  if (insertError) {
    return new Response(JSON.stringify({ error: insertError.message }), { status: 500 })
  }

  return new Response(
    JSON.stringify({
      success: true,
      transaction: {
        id: tx.id,
        amount,
        category,
        description,
        month,
      },
      message: `✅ ${amount}₪ נרשם ב-${category}`,
    }),
    {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    },
  )
})
