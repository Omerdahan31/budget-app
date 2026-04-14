import { formatNIS } from '../../../lib/calculations'
import { useAnimatedNumber } from '../../../hooks/useAnimatedNumber'
import type { OnboardingMode, Intent } from '../../../lib/types'

interface FirstValueProps {
  mode: OnboardingMode
  intent: Intent | null
  displayName: string | null
  partnerName: string | null
  salary: number
  partnerSalary?: number
  goalType?: string
  goalAmount?: number
  onNext: () => void
}

// Intent-specific messaging for solo
const SOLO_HEADLINES: Record<string, { title: string; body: string }> = {
  stop_guessing: {
    title: 'עכשיו אתה יודע.',
    body: 'זה מה שבטוח להוציא היום. לא צריך לנחש יותר. כל בוקר נגיד לך בדיוק כמה.',
  },
  exit_minus: {
    title: 'מצאנו כסף על הרצפה.',
    body: 'מנויים חוזרים שאולי לא צריך. זו כבר התחלה של כרית ביטחון.',
  },
  save_big: {
    title: 'היעד שלך? אפשרי.',
    body: 'אנחנו נזכיר, נעקוב, ונחגוג ביחד.',
  },
  just_breathe: {
    title: 'הנה התמונה. נקייה וברורה.',
    body: 'הכל תחת שליטה.',
  },
}

// Intent-specific messaging for family
const FAMILY_HEADLINES: Record<string, { title: string; body: string }> = {
  track_together: {
    title: 'הנה התמונה המשותפת שלכם.',
    body: 'עכשיו שניכם רואים לאן הולך הכסף.',
  },
  save_together: {
    title: 'ביחד? הרבה יותר קל.',
    body: 'אנחנו נעקוב ביחד על ההתקדמות.',
  },
  stop_fighting: {
    title: 'עכשיו רואים ביחד.',
    body: 'במקום לנחש ולריב — הנה התמונה. ברורה, לשניכם.',
  },
  curious_together: {
    title: 'הנה התמונה שלכם.',
    body: 'כל הכסף — במקום אחד, ביחד.',
  },
}

export function FirstValue({
  mode, intent, displayName, partnerName,
  salary, partnerSalary, goalType: _goalType, goalAmount, onNext,
}: FirstValueProps) {
  const totalSalary = salary + (partnerSalary || 0)
  // Estimate: 65% of salary goes to fixed expenses and spending → 35% remains
  const estimatedRemaining = Math.round(totalSalary * 0.35)
  const dailyBudget = Math.round(estimatedRemaining / 15) // ~mid-month estimate
  const animatedRemaining = useAnimatedNumber(estimatedRemaining)

  const isSolo = mode === 'solo'
  const headlines = isSolo
    ? SOLO_HEADLINES[intent || 'stop_guessing']
    : FAMILY_HEADLINES[intent || 'track_together']

  const greeting = isSolo
    ? `${displayName || 'היי'}, הנה התמונה שלך:`
    : `${displayName || 'היי'} ו${partnerName || 'בן/בת הזוג'}, הנה התמונה שלכם:`

  const remainLabel = isSolo ? 'נשאר לך עד סוף החודש' : 'נשאר לכם ביחד עד סוף החודש'

  const ctaText = isSolo
    ? 'יופי, קחו אותי הביתה ←'
    : 'יופי, עוד שלב אחד ←'

  return (
    <div className="min-h-screen flex flex-col px-4 pt-10 pb-10 bg-bg">
      <div className="animate-fade-slide text-center mb-6">
        <span className="text-3xl">✨</span>
        <p className="text-base text-text2 mt-2">{greeting}</p>
      </div>

      {/* Hero */}
      <div className="rounded-[2rem] bg-gradient-to-br from-success to-emerald-400 px-6 py-8 text-white text-center mb-6 shadow-lg relative overflow-hidden animate-fade-slide stagger-1">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/20 blur-2xl" />
        <div className="text-white/80 text-sm mb-1">{isSolo ? '💰' : '👫'}</div>
        <div className="text-5xl font-black mb-1" dir="ltr">{formatNIS(animatedRemaining)}</div>
        <div className="text-white/80 text-sm">{remainLabel}</div>
        <div className="flex justify-center gap-2 mt-4">
          <span className="bg-white/15 rounded-xl px-3 py-1.5 text-xs" dir="ltr">{formatNIS(dailyBudget)}/יום</span>
          <span className="bg-white/15 rounded-xl px-3 py-1.5 text-xs">15 ימים</span>
        </div>
      </div>

      {/* Intent-specific insight */}
      <div className="glass-card rounded-[1.5rem] p-5 mb-4 border-r-3 border-accent2 animate-fade-slide stagger-2">
        <div className="font-bold text-text mb-1">{headlines.title}</div>
        <div className="text-sm text-text2 leading-relaxed">{headlines.body}</div>
        {intent === 'exit_minus' && (
          <div className="mt-2 text-sm text-text2">
            <span className="font-semibold" dir="ltr">{formatNIS(5844)}/שנה</span> על מנויים — שווה לבדוק אם צריך את כולם.
          </div>
        )}
        {intent === 'stop_guessing' && (
          <div className="mt-2 text-lg font-bold text-accent" dir="ltr">
            {formatNIS(dailyBudget)} ליום
          </div>
        )}
      </div>

      {/* General insight */}
      <div className="glass-card rounded-[1.5rem] p-5 mb-4 animate-fade-slide stagger-3">
        <div className="flex items-start gap-3">
          <span className="text-xl">📊</span>
          <div>
            <div className="text-sm text-text">הקטגוריה שהכי בולטת אצל רוב האנשים?</div>
            <div className="text-sm text-text2 mt-1">אוכל בחוץ. תמיד אוכל בחוץ. 🍕</div>
            <div className="text-xs text-text3 mt-1">רוב המשתמשים מופתעים מהמספר (גם אנחנו היינו 😅)</div>
          </div>
        </div>
      </div>

      {/* Goal — if applicable */}
      {(intent === 'save_big' || intent === 'save_together') && goalAmount && (
        <div className="glass-card rounded-[1.5rem] p-5 mb-4 border-r-3 border-success animate-fade-slide stagger-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">🎯</span>
            <div>
              <div className="font-bold text-text">{formatNIS(goalAmount)}</div>
              <div className="text-sm text-text2 mt-1">
                {isSolo
                  ? `אם תחסוך ${formatNIS(Math.round(goalAmount / 12))}/חודש — תגיע ליעד תוך שנה.`
                  : `אם תחסכו ${formatNIS(Math.round(goalAmount / 10))}/חודש ביחד — תגיעו ליעד תוך 10 חודשים. ביחד זה יותר קל.`
                }
              </div>
              <div className="text-sm font-medium text-success mt-1">אפשרי לגמרי.</div>
            </div>
          </div>
        </div>
      )}

      {/* Family-specific: duplicate subscriptions */}
      {!isSolo && intent !== 'save_together' && (
        <div className="glass-card rounded-[1.5rem] p-5 mb-4 animate-fade-slide stagger-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">🔍</span>
            <div>
              <div className="text-sm text-text">
                כשנחבר את החשבונות של שניכם — נוכל לזהות <strong>מנויים כפולים</strong>.
              </div>
              <div className="text-xs text-text3 mt-1">
                Netflix אצל שניכם? Spotify פעמיים? שווה לבדוק.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="mt-auto">
        <button
          onClick={onNext}
          className="w-full py-4 bg-gradient-to-r from-accent to-accent2 text-white font-bold text-lg rounded-2xl shadow-lg active:scale-[0.98] transition-all"
        >
          {ctaText}
        </button>
      </div>
    </div>
  )
}
