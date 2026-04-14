import type { FamilyIntent as FamilyIntentType } from '../../../lib/types'

interface FamilyIntentProps {
  userName: string
  partnerName: string
  onSelect: (intent: FamilyIntentType) => void
}

const INTENTS: { key: FamilyIntentType; emoji: string; title: string; quote: string }[] = [
  {
    key: 'track_together',
    emoji: '💰',
    title: 'לדעת לאן הולך הכסף',
    quote: 'מוציאים ולא יודעים על מה',
  },
  {
    key: 'save_together',
    emoji: '🎯',
    title: 'לחסוך למשהו ביחד',
    quote: 'יש לנו יעד משותף ואנחנו רוצים להגיע',
  },
  {
    key: 'stop_fighting',
    emoji: '🤝',
    title: 'להפסיק לריב על כסף',
    quote: 'כל חודש אותן מריבות, רוצים לראות ביחד מה קורה',
  },
  {
    key: 'curious_together',
    emoji: '🔍',
    title: 'סקרנים',
    quote: 'רוצים לראות מה יש כאן',
  },
]

export function FamilyIntent({ userName, partnerName, onSelect }: FamilyIntentProps) {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 bg-bg">
      <div className="animate-fade-slide mb-8">
        <h2 className="text-2xl font-bold text-text leading-snug">
          {userName} ו{partnerName},
        </h2>
        <p className="text-base text-text2 mt-1">מה הכי חשוב לכם עכשיו?</p>
      </div>

      <div className="space-y-3">
        {INTENTS.map((item, i) => (
          <button
            key={item.key}
            onClick={() => onSelect(item.key)}
            className={`w-full glass-card rounded-[1.5rem] p-5 text-right hover:shadow-lg active:scale-[0.98] transition-all animate-fade-slide stagger-${i + 1}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-0.5">{item.emoji}</span>
              <div>
                <div className="font-bold text-text mb-1">{item.title}</div>
                <div className="text-sm text-text2 leading-relaxed">"{item.quote}"</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
