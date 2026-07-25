export type CounterKind = 'simple'

export interface CounterDef {
  id: string
  label: string
  kind: CounterKind
  sectionId: string
  /** Replay counter supports a dedicated reset button */
  hasReset?: boolean
}

export interface SectionDef {
  id: string
  title: string
}

export interface DerivedMetricDef {
  id: string
  label: string
  compute: (counters: Record<string, number>) => string
}

export type ReversePointAction =
  | { id: string; label: string; kind: 'add'; amount: number }
  | { id: string; label: string; kind: 'floor'; amount: number }

export interface ReversePointDef {
  gainActions: ReversePointAction[]
  stockActions: ReversePointAction[]
}

export interface MachineDefinition {
  id: string
  name: string
  shortName?: string
  sections: SectionDef[]
  counters: CounterDef[]
  reversePoint: ReversePointDef
  derivedMetrics: DerivedMetricDef[]
  /** v2: setting estimation metadata */
  metadata?: Record<string, unknown>
}

export function initialCounters(def: MachineDefinition): Record<string, number> {
  const out: Record<string, number> = {}
  for (const c of def.counters) {
    out[c.id] = 0
  }
  return out
}

export function counterIdsForMachine(def: MachineDefinition): string[] {
  return def.counters.map((c) => c.id)
}
