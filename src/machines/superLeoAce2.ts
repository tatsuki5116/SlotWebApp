import type { MachineDefinition } from './types'

const sections = [
  { id: 'replay', title: 'リプレイ' },
  { id: 'howard', title: 'ハワード' },
  { id: 'reversePoint', title: 'リバースポイント' },
] as const

export const superLeoAce2: MachineDefinition = {
  id: 'super-leo-ace-2',
  name: 'スマスロスーパーリオエース2',
  shortName: 'リオエース2',
  sections: [...sections],
  counters: [
    {
      id: 'replay',
      label: 'リプレイ',
      kind: 'simple',
      sectionId: 'replay',
      hasReset: true,
    },
    {
      id: 'howard_draw',
      label: 'ハワード抽選',
      kind: 'simple',
      sectionId: 'howard',
    },
    {
      id: 'howard_win',
      label: 'ハワード当選',
      kind: 'simple',
      sectionId: 'howard',
    },
  ],
  reversePoint: {
    gainActions: [
      { id: 'rp_gain_small', label: '小 +1', kind: 'add', amount: 1 },
      { id: 'rp_gain_mid', label: '中 +10', kind: 'add', amount: 10 },
      { id: 'rp_gain_large', label: '大 +20', kind: 'add', amount: 20 },
    ],
    stockActions: [
      { id: 'rp_stock_small', label: '蓄積小', kind: 'floor', amount: 80 },
      { id: 'rp_stock_mid', label: '蓄積中', kind: 'floor', amount: 90 },
      { id: 'rp_stock_large', label: '蓄積大', kind: 'floor', amount: 97 },
    ],
  },
  derivedMetrics: [
    {
      id: 'howard_win_rate',
      label: 'ハワード当選率',
      compute: (c) => {
        const draw = c['howard_draw'] ?? 0
        const win = c['howard_win'] ?? 0
        if (draw === 0) return '—'
        return `${((win / draw) * 100).toFixed(1)}%`
      },
    },
  ],
  metadata: {
    settingEstimation: 'v2',
  },
}
