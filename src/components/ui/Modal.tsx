import type { ReactNode } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  actions?: ReactNode
}

export function Modal({ open, onClose, title, children, actions }: ModalProps) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[300] flex justify-center items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-card/90 backdrop-blur-xl rounded-2xl p-6 w-[90%] max-w-md
          border border-border2 shadow-2xl animate-fade-slide"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="modal-title" className="text-lg font-semibold mb-4">{title}</h3>
        {children}
        {actions && (
          <div className="flex gap-2 mt-4">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}
