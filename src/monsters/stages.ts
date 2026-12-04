import { caveMonsters } from '@/monsters/cave-monsters'
import { floatingTempleMonsters } from '@/monsters/floating-temple-monsters'
import { forestMonsters } from '@/monsters/forest-monsters'
import type { MonsterDefinition } from '@/monsters/monster-definition'
import { moonInteriorMonsters } from '@/monsters/moon-interior-monsters'
import { moonSurfaceMonsters } from '@/monsters/moon-surface-monsters'
import { stormMountainMonsters } from '@/monsters/storm-mountain-monsters'
import { summitTempleMonsters } from '@/monsters/summit-temple-monsters'
import { superbossMonsters } from '@/monsters/superboss-monsters'
import { volcanoMonsters } from '@/monsters/volcano-monsters'

/** Every monster in stage order: index 0 is stage 1. */
export const stageMonsters: readonly MonsterDefinition[] = [
  ...forestMonsters,
  ...caveMonsters,
  ...volcanoMonsters,
  ...stormMountainMonsters,
  ...summitTempleMonsters,
  ...floatingTempleMonsters,
  ...moonSurfaceMonsters,
  ...moonInteriorMonsters,
  ...superbossMonsters,
]
