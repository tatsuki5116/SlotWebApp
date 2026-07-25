import { useEffect, useState } from 'react'

interface NumberEditorProps {
  value: number
  onChange: (value: number) => void
  min?: number
  className?: string
}

export function NumberEditor({
  value,
  onChange,
  min = 0,
  className = '',
}: NumberEditorProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(String(value))

  useEffect(() => {
    if (!editing) setDraft(String(value))
  }, [value, editing])

  const commit = () => {
    const parsed = parseInt(draft, 10)
    if (!Number.isNaN(parsed)) {
      onChange(Math.max(min, parsed))
    }
    setEditing(false)
  }

  if (editing) {
    return (
      <input
        type="number"
        inputMode="numeric"
        className={`number-editor-input ${className}`}
        value={draft}
        autoFocus
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit()
          if (e.key === 'Escape') {
            setDraft(String(value))
            setEditing(false)
          }
        }}
      />
    )
  }

  return (
    <button
      type="button"
      className={`number-editor-display ${className}`}
      onClick={() => setEditing(true)}
      aria-label="数値を編集"
    >
      {value}
    </button>
  )
}
