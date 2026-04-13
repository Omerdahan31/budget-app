import { useState } from 'react'
import { FireIcon, TrophyIcon } from '@phosphor-icons/react'
import { Card, CardTitle } from '../ui/Card'
import { Toggle } from './Toggle'
import type { UserSettings, UserStreak } from '../../lib/types'

interface SettingsProps {
  settings: UserSettings
  streak?: UserStreak | null
  onUpdateSettings: (updates: Partial<Pick<UserSettings, 'salary_raised' | 'mc_frozen'>>) => Promise<void>
  onSignOut: () => Promise<void>
  apiKey?: { hasKey: boolean; generateKey: () => Promise<string | null>; revokeKey: () => Promise<void> }
  supabaseUrl?: string
}

export function Settings({ settings, streak, onUpdateSettings, onSignOut, apiKey, supabaseUrl }: SettingsProps) {
  const [generatedKey, setGeneratedKey] = useState<string | null>(null)
  const [keyLoading, setKeyLoading] = useState(false)

  async function handleGenerateKey() {
    if (!apiKey) return
    setKeyLoading(true)
    const key = await apiKey.generateKey()
    setGeneratedKey(key)
    setKeyLoading(false)
  }

  async function handleRevokeKey() {
    if (!apiKey) return
    await apiKey.revokeKey()
    setGeneratedKey(null)
  }

  return (
    <div className="p-4">
      {/* General settings */}
      <Card>
        <CardTitle>הגדרות כלליות</CardTitle>
        <div className="flex justify-between items-center py-3.5 border-b border-border">
          <div>
            <div className="text-sm">העלאת שכר</div>
            <div className="text-xs text-text2">14,150 ➜ 18,150 ₪</div>
            {settings.salary_raised && (
              <div className="text-xs text-success mt-0.5">+₪4,000 לחודש</div>
            )}
          </div>
          <Toggle
            enabled={settings.salary_raised}
            onToggle={() => onUpdateSettings({ salary_raised: !settings.salary_raised })}
            label="העלאת שכר"
          />
        </div>

        <div className="flex justify-between items-center py-3.5">
          <div>
            <div className="text-sm">מאסטרקארד הוקפא</div>
            <div className="text-xs text-text2">לא משתמש בכרטיס</div>
          </div>
          <Toggle
            enabled={settings.mc_frozen}
            onToggle={() => onUpdateSettings({ mc_frozen: !settings.mc_frozen })}
            label="הקפאת מאסטרקארד"
          />
        </div>
      </Card>

      {/* Apple Shortcuts integration */}
      {apiKey && (
        <Card>
          <CardTitle>Apple Shortcuts</CardTitle>
          <p className="text-xs text-text2 mb-3">
            חבר את Apple Pay לאפליקציה - כל תשלום יירשם אוטומטית
          </p>

          {generatedKey ? (
            <div className="space-y-3">
              <div className="bg-warning/10 border border-warning/30 rounded-xl p-3 text-sm">
                <div className="font-semibold text-warning mb-1">שמור את המפתח! הוא לא יוצג שוב</div>
                <div
                  className="bg-card2 rounded-lg p-2 text-xs font-mono break-all select-all text-text"
                  dir="ltr"
                >
                  {generatedKey}
                </div>
              </div>
              <div className="bg-card2 rounded-xl p-3 text-xs text-text2 space-y-1.5">
                <div className="font-semibold text-text text-sm mb-2">הגדרת ה-Shortcut:</div>
                <div>1. פתח Shortcuts → Automation → +</div>
                <div>2. בחר "Transaction" (תשלום)</div>
                <div>3. הוסף פעולה "Get Contents of URL"</div>
                <div>4. URL:</div>
                <div className="bg-card rounded-lg p-1.5 font-mono break-all" dir="ltr">
                  {supabaseUrl}/functions/v1/log-expense
                </div>
                <div>5. Method: POST</div>
                <div>6. Headers:</div>
                <div className="bg-card rounded-lg p-1.5 font-mono text-[11px]" dir="ltr">
                  x-api-key: {generatedKey.slice(0, 8)}...
                  <br />
                  Content-Type: application/json
                </div>
                <div>7. Body (JSON):</div>
                <div className="bg-card rounded-lg p-1.5 font-mono text-[11px]" dir="ltr">
                  {`{"amount": [Amount], "merchant": [Merchant]}`}
                </div>
                <div className="text-text3 mt-1">* Amount ו-Merchant נשלפים אוטומטית מהעסקה</div>
              </div>
              <button
                onClick={() => setGeneratedKey(null)}
                className="w-full text-center text-sm text-accent py-2"
              >
                הבנתי, סגור
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {apiKey.hasKey ? (
                <>
                  <div className="flex items-center gap-2 text-sm text-success">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    מפתח API פעיל
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleGenerateKey}
                      disabled={keyLoading}
                      className="flex-1 bg-card2 border border-border text-text rounded-xl py-2.5 text-sm"
                    >
                      {keyLoading ? '...' : 'צור מפתח חדש'}
                    </button>
                    <button
                      onClick={handleRevokeKey}
                      className="bg-danger/10 text-danger border border-danger/30 rounded-xl px-4 py-2.5 text-sm"
                    >
                      בטל
                    </button>
                  </div>
                </>
              ) : (
                <button
                  onClick={handleGenerateKey}
                  disabled={keyLoading}
                  className="w-full bg-gradient-to-l from-accent to-[#5B4BD4] text-white rounded-xl py-3 text-sm font-semibold
                    active:scale-[0.97] transition-transform"
                >
                  {keyLoading ? 'יוצר...' : 'צור מפתח API ל-Apple Shortcuts'}
                </button>
              )}
            </div>
          )}
        </Card>
      )}

      {/* Streak stats */}
      {streak && streak.total_days_logged > 0 && (
        <Card>
          <CardTitle>סטטיסטיקות</CardTitle>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-gold flex items-center justify-center gap-1"><FireIcon size={22} weight="fill" /> {streak.current_streak}</div>
              <div className="text-[10px] text-text2">ברצף</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent2 flex items-center justify-center gap-1"><TrophyIcon size={22} weight="fill" /> {streak.longest_streak}</div>
              <div className="text-[10px] text-text2">שיא</div>
            </div>
            <div>
              <div className="text-lg font-bold text-success">{streak.total_days_logged}</div>
              <div className="text-[10px] text-text2">ימים סה"כ</div>
            </div>
          </div>
        </Card>
      )}

      {/* Danger zone */}
      <Card>
        <CardTitle>חשבון</CardTitle>
        <button
          onClick={onSignOut}
          className="w-full bg-danger/10 text-danger border border-danger/30 rounded-xl py-2.5 text-sm
            transition-all duration-200 active:scale-[0.97]"
        >
          התנתק
        </button>
      </Card>

      <Card className="text-center text-text3 text-xs">
        ניהול תקציב v3.0<br />
        הנתונים נשמרים בענן בצורה מאובטחת
      </Card>
    </div>
  )
}
