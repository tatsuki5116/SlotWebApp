import type { ReversePointAction } from '../machines/types'
import { NumberEditor } from './NumberEditor'

interface ReversePointPanelProps {
  current: number
  gainActions: ReversePointAction[]
  stockActions: ReversePointAction[]
  onSetCurrent: (value: number) => void
  onReset: () => void
  onAction: (action: ReversePointAction) => void
}

export function ReversePointPanel({
  current,
  gainActions,
  stockActions,
  onSetCurrent,
  onReset,
  onAction,
}: ReversePointPanelProps) {
  return (
    <div className="rp-panel">
      <div className="rp-current-row">
        <span className="row-label">リバースポイント</span>
        <NumberEditor
          value={current}
          onChange={onSetCurrent}
          className="rp-current-value"
        />
        <span className="rp-unit">pt</span>
        <button
          type="button"
          className="btn-reset-counter"
          onClick={onReset}
          aria-label="リバースポイントをリセット"
        >
          リセット
        </button>
      </div>

      <div className="rp-action-row">
        {gainActions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="btn-rp-action"
            onClick={() => onAction(action)}
          >
            {action.label}
          </button>
        ))}
      </div>

      <div className="rp-action-row">
        {stockActions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="btn-rp-action"
            onClick={() => onAction(action)}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  )
}
