import { BankIcon, EyeIcon, PencilSimpleIcon, LockIcon } from '@phosphor-icons/react'
import type { OnboardingPath } from '../../../lib/types'

interface PathSelectProps {
  displayName: string | null
  onSelect: (path: OnboardingPath) => void
}

export function PathSelect({ displayName, onSelect }: PathSelectProps) {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 bg-bg">
      <div className="animate-fade-slide mb-8">
        <h2 className="text-xl font-bold text-text">
          מעולה{displayName ? `, ${displayName}` : ''}!
        </h2>
        <p className="text-base text-text2 mt-1">עכשיו נראה לך את התמונה.</p>
      </div>

      <div className="space-y-3">
        {/* Bank Connection — primary */}
        <button
          onClick={() => onSelect('bank')}
          className="w-full glass-card rounded-[1.5rem] p-5 text-right hover:shadow-lg active:scale-[0.98] transition-all animate-fade-slide stagger-1 border-2 border-accent/20"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
              <BankIcon size={24} weight="duotone" className="text-accent" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-text mb-1">חיבור חשבון בנק</div>
              <div className="text-sm text-text2 mb-3">
                נחבר את הבנק וכרטיסי האשראי ותראו את התמונה המלאה מיד
              </div>
              <div className="flex items-center gap-3 text-xs text-text3">
                <span>✓ אוטומטי</span>
                <span>✓ מאובטח</span>
                <span>✓ 2 דקות</span>
              </div>
              <div className="mt-2 text-xs font-medium text-accent">⭐ הדרך הכי טובה להתחיל</div>
            </div>
          </div>
        </button>

        {/* Demo — secondary */}
        <button
          onClick={() => onSelect('demo')}
          className="w-full glass-card rounded-[1.5rem] p-5 text-right hover:shadow-lg active:scale-[0.98] transition-all animate-fade-slide stagger-2"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent2/10 flex items-center justify-center shrink-0">
              <EyeIcon size={24} weight="duotone" className="text-accent2" />
            </div>
            <div>
              <div className="font-bold text-text mb-1">קודם תראו לי</div>
              <div className="text-sm text-text2">
                אני רוצה להבין מה יש כאן לפני שאחבר חשבון
              </div>
              <div className="text-xs text-text3 mt-1">30 שניות · נתוני דוגמא</div>
            </div>
          </div>
        </button>

        {/* Manual — tertiary */}
        <button
          onClick={() => onSelect('manual')}
          className="w-full glass-card rounded-[1.5rem] p-4 text-right hover:shadow-lg active:scale-[0.98] transition-all animate-fade-slide stagger-3"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-card2 flex items-center justify-center shrink-0">
              <PencilSimpleIcon size={20} weight="duotone" className="text-text2" />
            </div>
            <div>
              <div className="font-medium text-text">אוסיף ידנית</div>
              <div className="text-xs text-text2">אני אכניס הוצאות בעצמי</div>
            </div>
          </div>
        </button>
      </div>

      {/* Trust box */}
      <div className="mt-8 p-4 rounded-2xl bg-success/5 border border-success/10 animate-fade-slide stagger-4">
        <div className="flex items-start gap-3">
          <LockIcon size={20} weight="duotone" className="text-success mt-0.5 shrink-0" />
          <div className="text-sm text-text2 leading-relaxed">
            הנתונים שלכם מוצפנים ונשמרים רק אצלכם.
            {' '}אנחנו לא מוכרים ולא משתפים מידע. לעולם.
          </div>
        </div>
      </div>
    </div>
  )
}
