import { useCallback, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { HowardPanel } from '../components/HowardPanel'
import { ReplayRow } from '../components/ReplayRow'
import { ReversePointPanel } from '../components/ReversePointPanel'
import { useSession } from '../hooks/useSession'
import { getMachineById } from '../machines/registry'
import type { ReversePointAction } from '../machines/types'

export function PlayPage() {
  const { machineId } = useParams<{ machineId: string }>()
  const def = machineId ? getMachineById(machineId) : undefined
  const {
    session,
    machine,
    increment,
    setCounter,
    adjustReversePoint,
    setReversePoint,
    floorReversePoint,
    undo,
    canUndo,
    reset,
  } = useSession(machineId)

  const [menuOpen, setMenuOpen] = useState(false)

  const handleFullReset = useCallback(() => {
    const ok = window.confirm(
      'すべてのカウントとリバースポイントをリセットします。よろしいですか？',
    )
    if (ok) {
      reset()
      setMenuOpen(false)
    }
  }, [reset])

  const handleRpAction = useCallback(
    (action: ReversePointAction) => {
      if (action.kind === 'add') {
        adjustReversePoint(action.amount)
      } else {
        floorReversePoint(action.amount)
      }
    },
    [adjustReversePoint, floorReversePoint],
  )

  if (!machineId || !def) {
    return <Navigate to="/" replace />
  }

  if (!session || !machine) {
    return (
      <div className="page play-page">
        <p className="loading">読み込み中…</p>
      </div>
    )
  }

  const counters = session.counters
  const replay = machine.counters.find((c) => c.id === 'replay')
  const howardRate =
    machine.derivedMetrics
      .find((m) => m.id === 'howard_win_rate')
      ?.compute(counters) ?? '—'

  return (
    <div className="page play-page">
      <header className="play-header">
        <Link to="/" className="btn-back" aria-label="機種選択に戻る">
          ←
        </Link>
        <h1 className="play-title">{machine.shortName ?? machine.name}</h1>
        <button
          type="button"
          className="btn-menu"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="メニュー"
          aria-expanded={menuOpen}
        >
          ⋮
        </button>
        {menuOpen ? (
          <div className="play-menu" role="menu">
            <button type="button" role="menuitem" onClick={handleFullReset}>
              全リセット
            </button>
          </div>
        ) : null}
      </header>

      {replay ? (
        <section className="play-section">
          <ReplayRow
            label={replay.label}
            value={counters.replay ?? 0}
            onIncrement={() => increment('replay')}
            onReset={() => setCounter('replay', 0)}
            onSetValue={(v) => setCounter('replay', v)}
          />
        </section>
      ) : null}

      <section className="play-section">
        <HowardPanel
          draw={counters.howard_draw ?? 0}
          win={counters.howard_win ?? 0}
          winRate={howardRate}
          onIncrementDraw={() => increment('howard_draw')}
          onIncrementWin={() => increment('howard_win')}
          onSetDraw={(v) => setCounter('howard_draw', v)}
          onSetWin={(v) => setCounter('howard_win', v)}
        />
      </section>

      <section className="play-section">
        <ReversePointPanel
          current={session.reversePointCurrent}
          gainActions={machine.reversePoint.gainActions}
          stockActions={machine.reversePoint.stockActions}
          onSetCurrent={setReversePoint}
          onReset={() => setReversePoint(0)}
          onAction={handleRpAction}
        />
      </section>

      <footer className="play-footer">
        <button
          type="button"
          className="btn-undo"
          onClick={undo}
          disabled={!canUndo}
        >
          取り消し
        </button>
      </footer>
    </div>
  )
}
