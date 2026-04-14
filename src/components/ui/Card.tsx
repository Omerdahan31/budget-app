import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`glass-card rounded-[1.5rem] p-5 mb-4 ${className}`}>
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
    <div className="text-[15px] font-semibold text-text mb-4 flex justify-between items-center">
      <span>{children}</span>
      {action}
    </div>
  )
}
