interface FABProps {
  onClick: () => void
  visible?: boolean
}

export function FAB({ onClick, visible = true }: FABProps) {
  if (!visible) return null

  return (
    <button
      onClick={onClick}
      aria-label="הוסף הוצאה"
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[90]
        w-16 h-16 rounded-[1.75rem] bg-gradient-to-tr from-accent to-accent2 text-white
        flex items-center justify-center
        shadow-[0_8px_24px_-6px_rgba(99,102,241,0.6)]
        transition-all duration-300 active:scale-90 hover:scale-105 hover:shadow-[0_12px_32px_-6px_rgba(99,102,241,0.7)]"
    >
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </button>
  )
}
