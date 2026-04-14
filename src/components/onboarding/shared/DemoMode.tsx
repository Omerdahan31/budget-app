import { formatNIS } from '../../../lib/calculations'
import { Card } from '../../ui/Card'
import { ProgressBar } from '../../ui/ProgressBar'

interface DemoModeProps {
  onConnect: () => void
  onSkip: () => void
}

const DEMO_CATEGORIES = [
  { name: 'מזון', spent: 1200, budget: 1500, pct: 80 },
  { name: 'אוכל בחוץ', spent: 1800, budget: 1200, pct: 150 },
  { name: 'בילויים', spent: 600, budget: 1000, pct: 60 },
  { name: 'מנויים', spent: 450, budget: 500, pct: 90 },
]

const DEMO_SUBSCRIPTIONS = [
  'Netflix', 'Spotify', 'חדר כושר', 'Apple', 'YouTube Premium', 'HOT',
]

export function DemoMode({ onConnect, onSkip }: DemoModeProps) {
  return (
    <div className="min-h-screen flex flex-col px-4 pt-8 pb-10 bg-bg">
      <div className="animate-fade-slide">
        {/* Demo badge */}
        <div className="flex justify-center mb-4">
          <span className="px-3 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
            נתוני דוגמא
          </span>
        </div>

        <p className="text-center text-text2 text-sm mb-6">
          הנה איך ברור נראה עם נתונים אמיתיים:
        </p>

        {/* Demo Hero */}
        <div className="rounded-[2rem] bg-gradient-to-br from-accent to-accent2 px-6 py-8 text-white text-center mb-6 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/20 blur-2xl" />
          <div className="text-white/80 text-sm mb-1">שלום ישראלי/ת 👋</div>
          <div className="text-4xl font-black mb-1" dir="ltr">{formatNIS(5240)}</div>
          <div className="text-white/80 text-sm">נשאר עד סוף החודש</div>
          <div className="flex justify-center gap-2 mt-4">
            <span className="bg-white/15 rounded-xl px-3 py-1.5 text-xs">₪175/יום</span>
            <span className="bg-white/15 rounded-xl px-3 py-1.5 text-xs">14 ימים</span>
          </div>
        </div>

        {/* Categories */}
        <Card>
          {DEMO_CATEGORIES.map((cat) => (
            <div key={cat.name} className="mb-4 last:mb-0">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-text">{cat.name}</span>
                <span className="text-text2 text-xs" dir="ltr">
                  {cat.spent.toLocaleString()} / {cat.budget.toLocaleString()} ₪
                </span>
              </div>
              <ProgressBar percentage={cat.pct} height={10} />
            </div>
          ))}
        </Card>

        {/* Subscription insight */}
        <Card className="border-r-3 border-accent2">
          <div className="flex items-start gap-3">
            <span className="text-xl">🔍</span>
            <div>
              <div className="font-bold text-text text-sm mb-1">מצאנו 6 מנויים חוזרים</div>
              <div className="text-sm text-text2">
                {formatNIS(487)}/חודש · {formatNIS(5844)}/שנה
              </div>
              <div className="text-xs text-text3 mt-1">
                {DEMO_SUBSCRIPTIONS.join(' · ')}
              </div>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <Card className="bg-accent/5 border border-accent/10">
          <p className="text-sm text-text mb-3">
            כל מה שראיתם כאן? עם חיבור חשבון — תראו את זה עם <strong>המספרים האמיתיים שלכם</strong>.
          </p>
          <button
            onClick={onConnect}
            className="w-full py-3 bg-gradient-to-r from-accent to-accent2 text-white font-bold rounded-xl shadow-md active:scale-[0.98] transition-all"
          >
            חברו חשבון בנק ←
          </button>
          <button
            onClick={onSkip}
            className="w-full mt-2 py-2 text-text2 text-sm"
          >
            אולי אחר כך — קחו אותי הביתה
          </button>
        </Card>
      </div>
    </div>
  )
}
