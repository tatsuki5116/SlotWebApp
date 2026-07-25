import { NumberEditor } from './NumberEditor'

interface ReplayRowProps {
  label: string
  value: number
  onIncrement: () => void
  onReset: () => void
  onSetValue: (value: number) => void
}

export function ReplayRow({
  label,
  value,
  onIncrement,
  onReset,
  onSetValue,
}: ReplayRowProps) {
  return (
    <div className="replay-row">
      <span className="row-label">{label}</span>
      <NumberEditor value={value} onChange={onSetValue} className="row-value" />
      <button
        type="button"
        className="btn-plus"
        onClick={onIncrement}
        aria-label={`${label}を1増やす`}
      >
        ＋
      </button>
      <button
        type="button"
        className="btn-reset-counter"
        onClick={onReset}
        aria-label={`${label}をリセット`}
      >
        リセット
      </button>
    </div>
  )
}
