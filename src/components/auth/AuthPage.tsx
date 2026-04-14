import { useState } from 'react'

interface AuthPageProps {
  onSignIn: (email: string, password: string) => Promise<void>
  onSignUp: (email: string, password: string) => Promise<void>
  onSignInWithGoogle?: () => Promise<void>
  onSignInWithApple?: () => Promise<void>
}

export function AuthPage({ onSignIn, onSignUp, onSignInWithGoogle, onSignInWithApple }: AuthPageProps) {
  const [socialLoading, setSocialLoading] = useState<'google' | 'apple' | null>(null)
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccessMsg('')

    try {
      if (mode === 'login') {
        await onSignIn(email, password)
      } else {
        await onSignUp(email, password)
        setSuccessMsg('נרשמת בהצלחה! בדוק את המייל לאישור.')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה לא צפויה')
    } finally {
      setLoading(false)
    }
  }

  function switchMode() {
    setMode(mode === 'login' ? 'signup' : 'login')
    setError('')
    setSuccessMsg('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-bg">
      <div className="bg-card rounded-2xl p-8 w-full max-w-sm border border-border shadow-sm animate-fade-slide">

        {/* Hero */}
        <div className="text-center mb-8">
          <img src="/logo/favicon.svg" alt="לוגו" className="w-16 h-16 mx-auto mb-1" />
          <h1 className="text-2xl font-bold mb-1">ניהול תקציב חכם</h1>
          <p className="text-text2 text-sm">קח שליטה על הכסף שלך</p>
        </div>

        {/* Mode Tabs */}
        <div className="flex bg-card2 rounded-xl p-1 mb-6">
          <button
            type="button"
            onClick={() => { if (mode !== 'login') switchMode() }}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
              mode === 'login'
                ? 'bg-accent text-white shadow-md'
                : 'text-text2 hover:text-text'
            }`}
          >
            התחבר
          </button>
          <button
            type="button"
            onClick={() => { if (mode !== 'signup') switchMode() }}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
              mode === 'signup'
                ? 'bg-accent text-white shadow-md'
                : 'text-text2 hover:text-text'
            }`}
          >
            הרשם
          </button>
        </div>

        {/* Social Login */}
        {(onSignInWithGoogle || onSignInWithApple) && (
          <div className="space-y-2.5 mb-5 animate-fade-slide">
            {onSignInWithGoogle && (
              <button
                type="button"
                disabled={socialLoading !== null}
                onClick={async () => {
                  setSocialLoading('google')
                  setError('')
                  try { await onSignInWithGoogle() } catch (err) {
                    setError(err instanceof Error ? err.message : 'שגיאה בהתחברות')
                    setSocialLoading(null)
                  }
                }}
                className="w-full flex items-center justify-center gap-3 bg-white border border-border rounded-xl py-3 px-4 text-sm font-medium text-text hover:bg-card2 active:scale-[0.98] transition-all shadow-sm"
              >
                {socialLoading === 'google' ? (
                  <div className="w-5 h-5 border-2 border-text3 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                המשך עם Google
              </button>
            )}

            {onSignInWithApple && (
              <button
                type="button"
                disabled={socialLoading !== null}
                onClick={async () => {
                  setSocialLoading('apple')
                  setError('')
                  try { await onSignInWithApple() } catch (err) {
                    setError(err instanceof Error ? err.message : 'שגיאה בהתחברות')
                    setSocialLoading(null)
                  }
                }}
                className="w-full flex items-center justify-center gap-3 bg-black text-white rounded-xl py-3 px-4 text-sm font-medium hover:bg-gray-900 active:scale-[0.98] transition-all shadow-sm"
              >
                {socialLoading === 'apple' ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                )}
                המשך עם Apple
              </button>
            )}

            <div className="flex items-center gap-3 text-text3 text-xs">
              <div className="flex-1 h-px bg-border" />
              <span>או</span>
              <div className="flex-1 h-px bg-border" />
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="animate-fade-slide stagger-1">
            <label className="block text-sm text-text2 mb-1.5" htmlFor="auth-email">
              אימייל
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              dir="ltr"
              autoComplete="email"
              aria-label="כתובת אימייל"
              className="w-full bg-card2 border border-border text-text rounded-xl px-4 py-3 text-left
                transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent-glow focus:outline-none"
              placeholder="email@example.com"
            />
          </div>

          {/* Password */}
          <div className="animate-fade-slide stagger-2">
            <label className="flex items-center gap-1.5 text-sm text-text2 mb-1.5" htmlFor="auth-password">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              סיסמה
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                dir="ltr"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                aria-label="סיסמה"
                className="w-full bg-card2 border border-border text-text rounded-xl px-4 py-3 text-left pl-12
                  transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent-glow focus:outline-none"
                placeholder="••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text2 hover:text-text transition-colors p-1"
                aria-label={showPassword ? 'הסתר סיסמה' : 'הצג סיסמה'}
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-danger-soft border border-danger/30 rounded-xl p-3 text-sm animate-fade-slide" role="alert" aria-live="polite">
              <span className="text-danger shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </span>
              <span className="text-danger">{error}</span>
            </div>
          )}

          {/* Success */}
          {successMsg && (
            <div className="flex items-center gap-2 bg-success/10 border border-success/30 rounded-xl p-3 text-sm animate-fade-slide" role="status" aria-live="polite">
              <span className="text-success shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <span className="text-success">{successMsg}</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="animate-fade-slide stagger-3 w-full bg-gradient-to-l from-accent to-[#5B4BD4] text-white font-semibold
              py-3.5 rounded-xl disabled:opacity-50 transition-all duration-200 active:scale-[0.97] shadow-md
              hover:shadow-lg hover:shadow-accent-glow"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>מתחבר...</span>
              </span>
            ) : (
              mode === 'login' ? 'התחבר' : 'צור חשבון'
            )}
          </button>
        </form>

        {/* Trust signal */}
        <div className="animate-fade-slide stagger-4 mt-6 text-center">
          <p className="text-text3 text-xs flex items-center justify-center gap-1.5">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            הנתונים שלך מוצפנים ומאובטחים
          </p>
        </div>
      </div>
    </div>
  )
}
