import { useAnimatedNumber } from '../../hooks/useAnimatedNumber'
import { formatNIS } from '../../lib/calculations'

interface SpendingRingProps {
  spent: number
  budget: number
  size?: number
  strokeWidth?: number
  label?: string
  /** Use light colors for dark backgrounds (e.g. inside purple header) */
  invertColors?: boolean
}

export function SpendingRing({
  spent,
  budget,
  size = 120,
  strokeWidth = 6,
  label = 'בטוח להוציא',
  invertColors = false,
}: SpendingRingProps) {
  const percentage = budget > 0 ? Math.min((spent / budget) * 100, 150) : 0
  const remaining = Math.max(0, budget - spent)
  const animatedRemaining = useAnimatedNumber(remaining)

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(percentage, 100) / 100) * circumference

  let ringColor = 'var(--color-ring-safe)'
  if (percentage >= 100) ringColor = 'var(--color-ring-danger)'
  else if (percentage >= 70) ringColor = 'var(--color-ring-caution)'

  const bgStroke = invertColors ? 'rgba(255,255,255,0.2)' : 'var(--color-border)'
  const labelColor = invertColors ? 'rgba(255,255,255,0.7)' : 'var(--color-text2)'
  const valueColor = invertColors
    ? '#FFFFFF'
    : remaining > 0 ? 'var(--color-text)' : 'var(--color-danger)'
  const subColor = invertColors ? 'rgba(255,255,255,0.5)' : 'var(--color-text3)'

  return (
    <div
      className="relative inline-flex items-center justify-center"
      role="progressbar"
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`ניצול תקציב: ${Math.round(percentage)}%`}
    >
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={bgStroke} strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={ringColor} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), stroke 0.3s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[10px]" style={{ color: labelColor }}>{label}</span>
        <span className="text-base font-bold" dir="ltr" style={{ color: valueColor }}>
          {formatNIS(animatedRemaining)}
        </span>
        <span className="text-[9px]" style={{ color: subColor }}>{Math.round(percentage)}%</span>
      </div>
    </div>
  )
}
