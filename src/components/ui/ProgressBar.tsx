import { getBarStatusTiered } from '../../lib/calculations'

interface ProgressBarProps {
  percentage: number
  height?: number
  showLabel?: boolean
  label?: string
}

const STATUS_COLORS = {
  ok: 'bg-success',
  warn: 'bg-warning',
  caution: 'bg-danger',
  over: 'bg-danger',
}

export function ProgressBar({ percentage, height = 10, showLabel = false, label }: ProgressBarProps) {
  const status = getBarStatusTiered(percentage)
  const clampedPct = Math.min(percentage, 100)
  const isOver = percentage >= 100

  return (
    <div
      className="bg-card2 rounded-full overflow-hidden relative"
      style={{ height }}
      role="progressbar"
      aria-valuenow={Math.round(percentage)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full ${STATUS_COLORS[status]} ${isOver ? 'bar-striped' : ''}`}
        style={{
          width: `${clampedPct}%`,
          transition: 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      />
      {showLabel && (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[0.7em] font-bold drop-shadow-md">
          {label || `${Math.round(percentage)}%`}
        </span>
      )}
    </div>
  )
}
