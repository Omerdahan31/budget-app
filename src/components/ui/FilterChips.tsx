import type { ReactNode } from 'react'

interface FilterOption {
  key: string
  label: string
  icon?: ReactNode
}

interface FilterChipsProps {
  options: FilterOption[]
  selected: string
  onChange: (key: string) => void
}

export function FilterChips({ options, selected, onChange }: FilterChipsProps) {
  return (
    <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide" role="radiogroup" aria-label="סינון">
      {options.map((option) => {
        const isActive = selected === option.key
        return (
          <button
            key={option.key}
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option.key)}
            className={`min-h-[40px] px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
              flex-shrink-0 border transition-all duration-150 active:scale-95
              ${isActive
                ? 'bg-accent text-white border-accent shadow-md'
                : 'bg-surface text-text2 border-border hover:border-border2'
              }`}
          >
            {option.icon && <span className="ml-1">{option.icon}</span>}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
