import { useState } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react'

interface FamilyProfileProps {
  displayName: string | null
  onSubmit: (data: {
    displayName: string
    partnerName: string
    salary: number
    partnerSalary?: number
    numChildren: number
  }) => void
  onBack: () => void
}

export function FamilyProfile({ displayName, onSubmit, onBack }: FamilyProfileProps) {
  const [name, setName] = useState(displayName || '')
  const [partnerName, setPartnerName] = useState('')
  const [salary, setSalary] = useState('')
  const [partnerSalary, setPartnerSalary] = useState('')
  const [children, setChildren] = useState(0)

  const canSubmit = name && partnerName && salary && Number(salary) > 0

  function handleSubmit() {
    if (!canSubmit) return
    onSubmit({
      displayName: name,
      partnerName,
      salary: Number(salary),
      partnerSalary: partnerSalary ? Number(partnerSalary) : undefined,
      numChildren: children,
    })
  }

  // Dynamic label for partner salary
  const partnerLabel = partnerName ? `של ${partnerName}:` : 'של בן/בת הזוג:'

  return (
    <div className="min-h-screen flex flex-col px-6 pt-12 bg-bg">
      <button onClick={onBack} className="flex items-center gap-1 text-text2 text-sm mb-6 self-start">
        <ArrowLeftIcon size={16} /> חזרה
      </button>

      <div className="animate-fade-slide">
        <h2 className="text-xl font-bold text-text mb-1">מעולה שאתם עושים את זה ביחד!</h2>
        <p className="text-base text-text2 mb-8">ספרו לנו קצת:</p>

        {/* Name */}
        <label className="block text-sm font-semibold text-text mb-2">השם שלך</label>
        <div className="glass-card rounded-2xl p-3.5 mb-5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="השם שלך"
            className="w-full text-base text-text bg-transparent outline-none"
          />
        </div>

        {/* Partner name */}
        <label className="block text-sm font-semibold text-text mb-2">השם של בן/בת הזוג</label>
        <div className="glass-card rounded-2xl p-3.5 mb-5">
          <input
            type="text"
            value={partnerName}
            onChange={(e) => setPartnerName(e.target.value)}
            placeholder="איך קוראים לו/ה?"
            className="w-full text-base text-text bg-transparent outline-none"
          />
        </div>

        {/* Salaries */}
        <label className="block text-sm font-semibold text-text mb-2">המשכורות שלכם (נטו)</label>

        <div className="flex gap-3 mb-1">
          <div className="flex-1">
            <p className="text-xs text-text2 mb-1.5">שלך:</p>
            <div className="glass-card rounded-xl p-3">
              <input
                type="number"
                inputMode="numeric"
                placeholder="₪"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-full text-lg font-bold text-text bg-transparent outline-none text-center"
                dir="ltr"
              />
            </div>
          </div>
          <div className="flex-1">
            <p className="text-xs text-text2 mb-1.5">{partnerLabel}</p>
            <div className="glass-card rounded-xl p-3">
              <input
                type="number"
                inputMode="numeric"
                placeholder="₪"
                value={partnerSalary}
                onChange={(e) => setPartnerSalary(e.target.value)}
                className="w-full text-lg font-bold text-text bg-transparent outline-none text-center"
                dir="ltr"
              />
            </div>
          </div>
        </div>
        <p className="text-xs text-text3 mb-6">משכורת בן/בת הזוג אופציונלית — אפשר להוסיף אחר כך</p>

        {/* Children */}
        <label className="block text-sm font-semibold text-text mb-2">כמה ילדים?</label>
        <div className="flex gap-2 mb-8">
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => setChildren(n)}
              className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
                children === n
                  ? 'bg-accent text-white shadow-md'
                  : 'glass-card text-text2'
              }`}
            >
              {n === 3 ? '3+' : n}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto pb-10">
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={`w-full py-4 font-bold text-lg rounded-2xl transition-all ${
            canSubmit
              ? 'bg-gradient-to-r from-accent to-accent2 text-white shadow-lg active:scale-[0.98]'
              : 'bg-surface text-text3'
          }`}
        >
          המשך ←
        </button>
        <p className="text-xs text-text3 text-center mt-3">ℹ️ הכל ניתן לשינוי בהגדרות</p>
      </div>
    </div>
  )
}
