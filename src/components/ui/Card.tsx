import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-card rounded-xl p-4 mb-3 border border-border ${className}`}>
      {children}
    </div>
  )
}

interface CardTitleProps {
  children: ReactNode
  action?: ReactNode
}

export function CardTitle({ children, action }: CardTitleProps) {
  return (
    <div className="text-sm text-text2 mb-2.5 flex justify-between items-center">
      <span>{children}</span>
      {action}
    </div>
  )
}
