import type { MachineDefinition } from './types'
import { superLeoAce2 } from './superLeoAce2'

const machines: MachineDefinition[] = [superLeoAce2]

const byId = new Map(machines.map((m) => [m.id, m]))

export function getAllMachines(): MachineDefinition[] {
  return machines
}

export function getMachineById(id: string): MachineDefinition | undefined {
  return byId.get(id)
}
