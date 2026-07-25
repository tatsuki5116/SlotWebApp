import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getMachineById } from '../machines/registry'
import type { MachineDefinition } from '../machines/types'
import {
  clearSession,
  ensureSessionForMachine,
  loadSession,
  saveSession,
  type SessionData,
} from '../storage/sessionStore'

const UNDO_LIMIT = 20

export type SessionAction =
  | { type: 'increment'; counterId: string; delta?: number }
  | { type: 'setCounter'; counterId: string; value: number }
  | { type: 'setReversePoint'; value: number }
  | { type: 'adjustReversePoint'; delta: number }
  | { type: 'floorReversePoint'; floor: number }

function applyAction(data: SessionData, action: SessionAction): SessionData {
  switch (action.type) {
    case 'increment': {
      const delta = action.delta ?? 1
      const current = data.counters[action.counterId] ?? 0
      return {
        ...data,
        counters: {
          ...data.counters,
          [action.counterId]: Math.max(0, current + delta),
        },
      }
    }
    case 'setCounter':
      return {
        ...data,
        counters: {
          ...data.counters,
          [action.counterId]: Math.max(0, action.value),
        },
      }
    case 'setReversePoint':
      return {
        ...data,
        reversePointCurrent: Math.max(0, action.value),
      }
    case 'adjustReversePoint':
      return {
        ...data,
        reversePointCurrent: Math.max(
          0,
          data.reversePointCurrent + action.delta,
        ),
      }
    case 'floorReversePoint':
      return {
        ...data,
        reversePointCurrent: Math.max(data.reversePointCurrent, action.floor),
      }
    default:
      return data
  }
}

export interface UseSessionResult {
  session: SessionData | null
  machine: MachineDefinition | null
  increment: (counterId: string) => void
  setCounter: (counterId: string, value: number) => void
  adjustReversePoint: (delta: number) => void
  setReversePoint: (value: number) => void
  floorReversePoint: (floor: number) => void
  undo: () => void
  canUndo: boolean
  reset: () => void
}

export function useSession(machineId: string | undefined): UseSessionResult {
  const machine = machineId ? getMachineById(machineId) ?? null : null
  const [session, setSession] = useState<SessionData | null>(() => {
    if (!machineId) return null
    return ensureSessionForMachine(machineId)
  })
  const undoStack = useRef<SessionData[]>([])
  const [undoCount, setUndoCount] = useState(0)

  useEffect(() => {
    if (!machineId) {
      setSession(null)
      undoStack.current = []
      setUndoCount(0)
      return
    }
    const next = ensureSessionForMachine(machineId)
    setSession(next)
    undoStack.current = []
    setUndoCount(0)
  }, [machineId])

  const pushUndo = useCallback((snapshot: SessionData) => {
    undoStack.current = [...undoStack.current.slice(-(UNDO_LIMIT - 1)), snapshot]
    setUndoCount(undoStack.current.length)
  }, [])

  const dispatch = useCallback(
    (action: SessionAction) => {
      setSession((prev) => {
        if (!prev) return prev
        pushUndo(prev)
        const next = applyAction(prev, action)
        saveSession(next)
        return next
      })
    },
    [pushUndo],
  )

  const increment = useCallback(
    (counterId: string) => dispatch({ type: 'increment', counterId }),
    [dispatch],
  )

  const setCounter = useCallback(
    (counterId: string, value: number) =>
      dispatch({ type: 'setCounter', counterId, value }),
    [dispatch],
  )

  const adjustReversePoint = useCallback(
    (delta: number) => dispatch({ type: 'adjustReversePoint', delta }),
    [dispatch],
  )

  const setReversePoint = useCallback(
    (value: number) => dispatch({ type: 'setReversePoint', value }),
    [dispatch],
  )

  const floorReversePoint = useCallback(
    (floor: number) => dispatch({ type: 'floorReversePoint', floor }),
    [dispatch],
  )

  const undo = useCallback(() => {
    const stack = undoStack.current
    if (stack.length === 0) return
    const previous = stack[stack.length - 1]
    undoStack.current = stack.slice(0, -1)
    setUndoCount(undoStack.current.length)
    saveSession(previous)
    setSession(previous)
  }, [])

  const reset = useCallback(() => {
    clearSession()
    undoStack.current = []
    setUndoCount(0)
    if (machineId) {
      const fresh = ensureSessionForMachine(machineId)
      setSession(fresh)
    } else {
      setSession(null)
    }
  }, [machineId])

  const canUndo = undoCount > 0

  return useMemo(
    () => ({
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
    }),
    [
      session,
      machine,
      increment,
      setCounter,
      adjustReversePoint,
      setReversePoint,
      floorReversePoint,
      undo,
      undoCount,
      reset,
    ],
  )
}

export function useHasActiveSession(): boolean {
  return loadSession() !== null
}
