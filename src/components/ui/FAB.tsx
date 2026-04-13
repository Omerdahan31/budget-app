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
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90]
        w-14 h-14 rounded-full bg-accent text-white
        flex items-center justify-center
        shadow-lg shadow-accent/30
        transition-all duration-200 active:scale-90 hover:shadow-xl"
    >
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </button>
  )
}
