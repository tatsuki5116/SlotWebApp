import type { ReactNode } from 'react'
import { NumberEditor } from './NumberEditor'

interface HowardPanelProps {
  draw: number
  win: number
  winRate: string
  onIncrementDraw: () => void
  onIncrementWin: () => void
  onSetDraw: (value: number) => void
  onSetWin: (value: number) => void
}

function HowardCell({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="howard-cell">
      <span className="howard-cell-label">{label}</span>
      <div className="howard-cell-body">{children}</div>
    </div>
  )
}

export function HowardPanel({
  draw,
  win,
  winRate,
  onIncrementDraw,
  onIncrementWin,
  onSetDraw,
  onSetWin,
}: HowardPanelProps) {
  return (
    <div className="howard-row">
      <HowardCell label="ハワード抽選">
        <NumberEditor
          value={draw}
          onChange={onSetDraw}
          className="howard-value"
        />
        <button
          type="button"
          className="btn-plus btn-plus-sm"
          onClick={onIncrementDraw}
          aria-label="ハワード抽選を1増やす"
        >
          ＋
        </button>
      </HowardCell>

      <div className="howard-divider" aria-hidden="true" />

      <HowardCell label="ハワード当選">
        <NumberEditor
          value={win}
          onChange={onSetWin}
          className="howard-value"
        />
        <button
          type="button"
          className="btn-plus btn-plus-sm"
          onClick={onIncrementWin}
          aria-label="ハワード当選を1増やす"
        >
          ＋
        </button>
      </HowardCell>

      <div className="howard-divider" aria-hidden="true" />

      <HowardCell label="ハワード当選率">
        <span className="howard-rate">{winRate}</span>
      </HowardCell>
    </div>
  )
}
