import { CATEGORIES, CATEGORY_KEYS } from '../../lib/constants'
import type { CategoryKey } from '../../lib/types'

interface CategoryPickerProps {
  selected: CategoryKey
  onChange: (cat: CategoryKey) => void
}

export function CategoryPicker({ selected, onChange }: CategoryPickerProps) {
  return (
    <div className="grid grid-cols-3 gap-2.5" role="radiogroup" aria-label="בחירת קטגוריה">
      {CATEGORY_KEYS.map((key) => {
        const cat = CATEGORIES[key]
        const isActive = selected === key
        return (
          <button
            key={key}
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(key)}
            className={`min-h-[64px] rounded-xl p-3 flex flex-col items-center justify-center gap-1
              border-2 transition-all duration-150 active:scale-95
              ${isActive
                ? 'border-accent bg-accent/15 ring-2 ring-accent-glow scale-[1.02]'
                : 'border-border bg-surface hover:border-border2'
              }`}
          >
            <span className="text-accent2">{cat.icon}</span>
            <span className="text-xs text-text2">{cat.name}</span>
          </button>
        )
      })}
    </div>
  )
}
