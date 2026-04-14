import type { SoloIntent as SoloIntentType } from '../../../lib/types'

interface SoloIntentProps {
  onSelect: (intent: SoloIntentType) => void
}

const INTENTS: { key: SoloIntentType; emoji: string; title: string; quote: string }[] = [
  {
    key: 'stop_guessing',
    emoji: '😮\u200d💨',
    title: 'להפסיק לנחש',
    quote: 'אני רוצה לפתוח את האפליקציה ולדעת בדיוק כמה אפשר להוציא היום',
  },
  {
    key: 'exit_minus',
    emoji: '🛟',
    title: 'לצאת מהמינוס',
    quote: 'נמאס לי לספור ימים עד המשכורת, אני רוצה כרית ביטחון',
  },
  {
    key: 'save_big',
    emoji: '🎯',
    title: 'לחסוך למשהו גדול',
    quote: 'יש לי חלום ספציפי ואני רוצה להגיע אליו',
  },
  {
    key: 'just_breathe',
    emoji: '🧘',
    title: 'סתם לנשום',
    quote: 'לא בהכרח בבעיה, פשוט רוצה לראות ולהרגיש שליטה',
  },
]

export function SoloIntent({ onSelect }: SoloIntentProps) {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 bg-bg">
      <div className="animate-fade-slide mb-8">
        <h2 className="text-2xl font-bold text-text leading-snug">
          השלווה הכלכלית
          <br />
          דופקת בדלת.
        </h2>
        <p className="text-base text-text2 mt-2">מה תרצה שישתנה?</p>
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
