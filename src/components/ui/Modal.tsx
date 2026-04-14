import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  actions?: ReactNode
}

export function Modal({ open, onClose, title, children, actions }: ModalProps) {
  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] flex justify-center items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{ isolation: 'isolate' }}
    >
      <div
        className="!bg-white rounded-[1.5rem] p-6 w-[90%] max-w-md
          border border-border/50 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.25)] animate-fade-slide"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="modal-title" className="text-xl font-bold text-text mb-4">{title}</h3>
        {children}
        {actions && (
          <div className="flex gap-3 mt-5">
            {actions}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}
