import { FIXED_EXPENSES } from '../../lib/constants'
import { getFixedTotal } from '../../lib/calculations'
import { Card, CardTitle } from '../ui/Card'

export function FixedExpenses() {
  return (
    <Card>
      <CardTitle>הוצאות קבועות חודשיות</CardTitle>

      {FIXED_EXPENSES.map((exp) => (
        <div key={exp.name} className="flex justify-between py-2.5 border-b border-border last:border-b-0 text-sm">
          <span className="flex items-center gap-2"><span className="text-text2">{exp.icon}</span> {exp.name}</span>
          <span className="font-semibold" dir="ltr">₪{exp.amount.toLocaleString()}</span>
        </div>
      ))}

      <div className="flex justify-between font-bold border-t-2 border-border mt-1 pt-3">
        <span>סה"כ קבועות</span>
        <span className="text-danger" dir="ltr">₪{getFixedTotal().toLocaleString()}</span>
      </div>
    </Card>
  )
}
