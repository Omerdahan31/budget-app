interface ToggleProps {
  enabled: boolean
  onToggle: () => void
  label?: string
}

export function Toggle({ enabled, onToggle, label }: ToggleProps) {
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <button
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      tabIndex={0}
      className={`w-[52px] h-7 rounded-full relative transition-colors border border-border cursor-pointer
        min-w-[52px] min-h-[44px] flex items-center
        ${enabled ? 'bg-accent' : 'bg-card2'}`}
    >
      <div
        className={`w-[22px] h-[22px] bg-white rounded-full absolute top-[2px] transition-all duration-200
          ${enabled ? 'left-[3px]' : 'right-[3px]'}`}
      />
    </button>
  )
}
