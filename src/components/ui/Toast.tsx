import type { ReactElement } from 'react'
import { ConfettiIcon } from '@phosphor-icons/react'
import type { Toast as ToastType } from '../../lib/types'

interface ToastContainerProps {
  toasts: ToastType[]
  onDismiss: (id: string) => void
}

const ICONS: Record<string, ReactElement> = {
  success: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  error: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  ),
  info: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
  ),
  celebration: (
    <ConfettiIcon size={18} weight="fill" />
  ),
}

const STYLES: Record<string, string> = {
  success: 'bg-success/15 border-success/40 text-success',
  error: 'bg-danger-soft border-danger/40 text-danger',
  info: 'bg-accent/15 border-accent/40 text-accent2',
  celebration: 'bg-gold/15 border-gold/40 text-gold',
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed top-4 left-4 right-4 z-[400] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="alert"
          onClick={() => onDismiss(toast.id)}
          className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border
            backdrop-blur-sm shadow-lg cursor-pointer animate-slide-up
            transition-all duration-200 hover:scale-[1.01] ${STYLES[toast.type]}`}
        >
          <span className="shrink-0">{ICONS[toast.type]}</span>
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  )
}
