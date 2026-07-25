import { getMachineById } from '../machines/registry'
import { initialCounters, type MachineDefinition } from '../machines/types'

export const SESSION_STORAGE_KEY = 'slotwebapp:v1:session'
export const SCHEMA_VERSION = 1

export interface SessionData {
  schemaVersion: number
  machineId: string
  counters: Record<string, number>
  reversePointCurrent: number
  updatedAt: string
}

export function createEmptySession(machineId: string): SessionData | null {
  const def = getMachineById(machineId)
  if (!def) return null
  return {
    schemaVersion: SCHEMA_VERSION,
    machineId,
    counters: initialCounters(def),
    reversePointCurrent: 0,
    updatedAt: new Date().toISOString(),
  }
}

export function loadSession(): SessionData | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SessionData
    if (parsed.schemaVersion !== SCHEMA_VERSION) return null
    if (!getMachineById(parsed.machineId)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveSession(data: SessionData): void {
  const next = { ...data, updatedAt: new Date().toISOString() }
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(next))
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_STORAGE_KEY)
}

export function mergeSessionWithDefinition(
  data: SessionData,
  def: MachineDefinition,
): SessionData {
  const defaults = initialCounters(def)
  const counters = { ...defaults, ...data.counters }
  for (const key of Object.keys(defaults)) {
    if (typeof counters[key] !== 'number' || Number.isNaN(counters[key])) {
      counters[key] = 0
    }
  }
  return {
    ...data,
    counters,
    reversePointCurrent:
      typeof data.reversePointCurrent === 'number' &&
      !Number.isNaN(data.reversePointCurrent)
        ? data.reversePointCurrent
        : 0,
  }
}

export function ensureSessionForMachine(machineId: string): SessionData | null {
  const def = getMachineById(machineId)
  if (!def) return null

  const existing = loadSession()
  if (existing?.machineId === machineId) {
    return mergeSessionWithDefinition(existing, def)
  }
  if (existing && existing.machineId !== machineId) {
    const fresh = createEmptySession(machineId)
    if (fresh) saveSession(fresh)
    return fresh
  }
  const fresh = createEmptySession(machineId)
  if (fresh) saveSession(fresh)
  return fresh
}
