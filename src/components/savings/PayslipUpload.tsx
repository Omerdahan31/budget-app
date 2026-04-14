import { useRef, useState } from 'react'
import { UploadSimpleIcon, CheckCircleIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { usePayslipParser } from '../../hooks/usePayslipParser'
import { SAVINGS_TYPES } from '../../lib/constants'
import type { SavingsAccount, SavingsType } from '../../lib/types'

type NewAccount = Omit<SavingsAccount, 'id' | 'user_id' | 'account_key' | 'created_at' | 'updated_at'>

interface ParsedField {
  type: SavingsType
  name: string
  provider: string
  monthly_employee: number
  monthly_employer: number
  current_balance: number
  notes: string
}

interface Props {
  onConfirm: (accounts: NewAccount[]) => Promise<void>
}

export function PayslipUpload({ onConfirm }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { parsePayslip, loading, result, error, reset } = usePayslipParser()
  const [fields, setFields] = useState<ParsedField[]>([])
  const [confirming, setConfirming] = useState(false)
  const [done, setDone] = useState(false)

  // Build editable fields once result arrives
  function buildFields(r: typeof result) {
    if (!r) return []
    const list: ParsedField[] = []
    if (r.pension_employee || r.pension_employer) {
      list.push({
        type: 'pension',
        name: 'פנסיה',
        provider: r.pension_provider ?? '',
        monthly_employee: r.pension_employee ?? 0,
        monthly_employer: r.pension_employer ?? 0,
        current_balance: 0,
        notes: '',
      })
    }
    if (r.education_fund_employee || r.education_fund_employer) {
      list.push({
        type: 'education_fund',
        name: 'קרן השתלמות',
        provider: r.education_fund_provider ?? '',
        monthly_employee: r.education_fund_employee ?? 0,
        monthly_employer: r.education_fund_employer ?? 0,
        current_balance: 0,
        notes: '',
      })
    }
    if (r.provident_employee || r.provident_employer) {
      list.push({
        type: 'provident',
        name: 'קרן גמל',
        provider: r.provident_provider ?? '',
        monthly_employee: r.provident_employee ?? 0,
        monthly_employer: r.provident_employer ?? 0,
        current_balance: 0,
        notes: '',
      })
    }
    return list
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    await parsePayslip(file)
  }

  // When result arrives, populate fields
  if (result && fields.length === 0) {
    const built = buildFields(result)
    setFields(built)
  }

  function updateField<K extends keyof ParsedField>(idx: number, key: K, val: ParsedField[K]) {
    setFields(prev => prev.map((f, i) => (i === idx ? { ...f, [key]: val } : f)))
  }

  async function handleConfirm() {
    setConfirming(true)
    await onConfirm(fields)
    setConfirming(false)
    setDone(true)
    reset()
    setFields([])
  }

  function handleReset() {
    reset()
    setFields([])
    setDone(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  if (done) {
    return (
      <div className="glass-card rounded-2xl p-6 text-center">
        <CheckCircleIcon size={40} className="text-success mx-auto mb-2" weight="duotone" />
        <div className="font-semibold">הקופות נוצרו בהצלחה!</div>
        <button onClick={handleReset} className="mt-3 text-xs text-accent underline">
          העלה תלוש נוסף
        </button>
      </div>
    )
  }

  // Show parsed results for confirmation
  if (result && fields.length > 0) {
    return (
      <div className="glass-card rounded-2xl p-4">
        <div className="font-semibold mb-1">מצאנו בתלוש:</div>
        <p className="text-xs text-text2 mb-4">ניתן לערוך לפני האישור</p>

        <div className="space-y-4">
          {fields.map((f, i) => {
            const typeDef = SAVINGS_TYPES[f.type]
            return (
              <div key={i} className="border border-border rounded-xl p-3">
                <div
                  className="flex items-center gap-2 mb-2 font-semibold text-sm"
                  style={{ color: typeDef.color }}
                >
                  <span className="w-4 h-4">{typeDef.icon}</span>
                  {typeDef.name}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="col-span-2">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-text2">יתרה נוכחית (₪)</span>
                      <span className="text-danger font-bold">*</span>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={f.current_balance || ''}
                      onChange={e => updateField(i, 'current_balance', parseFloat(e.target.value) || 0)}
                      placeholder="כמה כסף יש בקופה היום?"
                      className={`w-full px-2 py-1.5 rounded-lg border bg-card/50 focus:outline-none focus:border-accent ${
                        !f.current_balance ? 'border-danger/50 bg-danger/5' : 'border-border'
                      }`}
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <div className="text-text2 mb-0.5">הפקדת עובד (₪/חודש)</div>
                    <input
                      type="number"
                      value={f.monthly_employee || ''}
                      onChange={e => updateField(i, 'monthly_employee', parseFloat(e.target.value) || 0)}
                      className="w-full px-2 py-1.5 rounded-lg border border-border bg-card/50 focus:outline-none focus:border-accent"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <div className="text-text2 mb-0.5">הפקדת מעסיק (₪/חודש)</div>
                    <input
                      type="number"
                      value={f.monthly_employer || ''}
                      onChange={e => updateField(i, 'monthly_employer', parseFloat(e.target.value) || 0)}
                      className="w-full px-2 py-1.5 rounded-lg border border-border bg-card/50 focus:outline-none focus:border-accent"
                      dir="ltr"
                    />
                  </div>
                  <div className="col-span-2">
                    <div className="text-text2 mb-0.5">חברה מנהלת</div>
                    <input
                      type="text"
                      value={f.provider}
                      onChange={e => updateField(i, 'provider', e.target.value)}
                      placeholder="לא ידוע"
                      className="w-full px-2 py-1.5 rounded-lg border border-border bg-card/50 focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {fields.length === 0 && (
          <p className="text-sm text-text2 text-center py-3">
            לא זוהו פרטי חיסכון בתלוש. נסה תמונה ברורה יותר.
          </p>
        )}

        <div className="flex gap-2 mt-4">
          <button
            onClick={handleReset}
            className="flex-1 py-2.5 rounded-xl border border-border text-text2 text-sm hover:bg-card2"
          >
            ביטול
          </button>
          <button
            onClick={handleConfirm}
            disabled={confirming || fields.length === 0 || fields.some(f => !f.current_balance)}
            className="flex-1 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold disabled:opacity-50"
          >
            {confirming ? 'יוצר קופות...' : `צור ${fields.length} קופות`}
          </button>
        </div>
      </div>
    )
  }

  // Upload state
  return (
    <div className="glass-card rounded-2xl p-6 text-center">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,application/pdf"
        onChange={handleFile}
        className="hidden"
      />

      {loading ? (
        <>
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <div className="text-sm font-medium">מנתח תלוש...</div>
          <div className="text-xs text-text2 mt-1">Claude Vision בעבודה</div>
        </>
      ) : error ? (
        <>
          <WarningCircleIcon size={36} className="text-danger mx-auto mb-2" weight="duotone" />
          <div className="text-sm font-medium text-danger mb-1">שגיאה בניתוח</div>
          <div className="text-xs text-text2 mb-3">{error}</div>
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-accent/10 text-accent text-sm font-medium"
          >
            נסה שוב
          </button>
        </>
      ) : (
        <>
          <UploadSimpleIcon size={36} className="text-accent mx-auto mb-3" weight="duotone" />
          <div className="font-semibold mb-1">העלה תלוש שכר</div>
          <div className="text-xs text-text2 mb-4">
            Claude Vision יחלץ אוטומטית פנסיה, קרן השתלמות וגמל
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-3 rounded-xl bg-accent text-white font-semibold text-sm"
          >
            בחר קובץ (PDF / תמונה)
          </button>
        </>
      )}
    </div>
  )
}
