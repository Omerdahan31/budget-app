// Supabase Edge Function: parse-payslip
// Accepts a base64-encoded payslip (PDF or image), sends to Claude Vision,
// returns a structured PayslipParseResult JSON.
//
// POST /functions/v1/parse-payslip
// Headers: Authorization: Bearer <supabase-auth-token>
// Body: { file: string (base64), mediaType: string, filename: string }
//
// Required secret: ANTHROPIC_API_KEY

import Anthropic from 'npm:@anthropic-ai/sdk'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: CORS_HEADERS })
  }

  if (req.method !== 'POST') {
    return json({ error: 'POST only' }, 405)
  }

  const authHeader = req.headers.get('Authorization')
  if (!authHeader) {
    return json({ error: 'Unauthorized' }, 401)
  }

  let body: { file?: string; mediaType?: string; filename?: string }
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }

  if (!body.file) {
    return json({ error: 'Missing file field' }, 400)
  }

  const mediaType = body.mediaType || 'image/jpeg'
  const isPdf = mediaType === 'application/pdf'

  const client = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY') })

  // Build the content block for Claude Vision
  const fileBlock = isPdf
    ? {
        type: 'document' as const,
        source: {
          type: 'base64' as const,
          media_type: 'application/pdf' as const,
          data: body.file,
        },
      }
    : {
        type: 'image' as const,
        source: {
          type: 'base64' as const,
          media_type: mediaType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
          data: body.file,
        },
      }

  const prompt = `זהו תלוש שכר ישראלי. חלץ את הפרטים הבאים ב-JSON בלבד, ללא טקסט נוסף, ללא markdown:
{
  "gross_salary": number or null,
  "net_salary": number or null,
  "pension_employee": number or null,
  "pension_employer": number or null,
  "pension_provider": string or null,
  "education_fund_employee": number or null,
  "education_fund_employer": number or null,
  "education_fund_provider": string or null,
  "provident_employee": number or null,
  "provident_employer": number or null,
  "provident_provider": string or null,
  "disability_insurance": number or null
}
אם ערך לא קיים בתלוש, החזר null. כל הסכומים בשקלים חדשים (מספרים בלבד, ללא סימן מטבע).`

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [fileBlock, { type: 'text', text: prompt }],
        },
      ],
    })

    const text = response.content[0].type === 'text' ? response.content[0].text : ''
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return json({ error: 'Could not extract JSON from Claude response' }, 500)
    }

    const result = JSON.parse(jsonMatch[0])
    return json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return json({ error: message }, 500)
  }
})
