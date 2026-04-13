import { useEffect, type ReactNode } from 'react'
import { ConfettiIcon } from '@phosphor-icons/react'

interface CelebrationOverlayProps {
  show: boolean
  message: string
  icon?: ReactNode
  onDismiss: () => void
}

export function CelebrationOverlay({
  show,
  message,
  icon = <ConfettiIcon size={48} weight="fill" />,
  onDismiss,
}: CelebrationOverlayProps) {
  // Auto-dismiss after 3.5 seconds
  useEffect(() => {
    if (!show) return
    const timer = setTimeout(onDismiss, 3500)
    return () => clearTimeout(timer)
  }, [show, onDismiss])

  if (!show) return null

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onDismiss}
      role="dialog"
      aria-modal="true"
      aria-label="חגיגה"
    >
      {/* Confetti particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: '-5%',
              backgroundColor: ['var(--color-gold)', 'var(--color-confetti)', 'var(--color-accent)', 'var(--color-success)'][i % 4],
              animation: `confettiFall ${2 + Math.random() * 2}s ease-in ${Math.random() * 0.5}s forwards`,
            }}
          />
        ))}
      </div>

      {/* Celebration card */}
      <div
        className="bg-card border border-border2 rounded-2xl p-8 text-center mx-4 max-w-xs
          animate-celebration shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex justify-center text-gold">{icon}</div>
        <p className="text-lg font-bold text-text mb-2">{message}</p>
        <p className="text-sm text-text2">המשך ככה!</p>
        <button
          onClick={onDismiss}
          className="mt-4 px-6 py-2 bg-accent text-white rounded-full text-sm font-semibold
            transition-transform active:scale-95"
        >
          תודה!
        </button>
      </div>
    </div>
  )
}
