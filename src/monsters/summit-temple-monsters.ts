import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 21–25 (Summit Temple), in stage order. HP, damage, timings, rewards, and skill names
 * are rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const summitTempleMonsters: MonsterDefinition[] = [
  {
    name: 'Ancient Construct',
    boss: false,
    maxHp: 320,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Immune,
      ice: DamageResponse.Immune,
      thunder: DamageResponse.Immune,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Stone Fist', hit: { physical: 18 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 150, gold: { min: 30, max: 45 }, drops: [] },
    sprite: { image: '/enemies/summit-temple/ancient-construct.webp' },
  },
  {
    name: 'Counterattacking Sentinel',
    boss: false,
    maxHp: 340,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Halberd', hit: { physical: 16 }, hits: 1, cooldown: 2800, initialCooldown: 2800 },
    skills: [
      {
        id: 'counterattacking-sentinel-counter-stance',
        name: 'Counter Stance',
        description: 'Counterattacks after taking several hits',
        cooldown: 8000,
        initialCooldown: 1000,
        effects: [
          { type: EffectType.Retaliation, target: EffectTarget.Self, afterHits: 5, hit: { physical: 30 }, hits: 1 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 160, gold: { min: 32, max: 48 }, drops: [] },
    sprite: { image: '/enemies/summit-temple/counterattacking-sentinel.webp' },
  },
  {
    name: 'Unstable Construct',
    boss: false,
    maxHp: 360,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Slam', hit: { physical: 18 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'unstable-construct-unstable-plating',
        name: 'Unstable Plating',
        description: 'Greatly reduces damage from each hit',
        cooldown: 10000,
        initialCooldown: 500,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 10, duration: 5000 }],
      },
      {
        id: 'unstable-construct-unstable-phase',
        name: 'Unstable Phase',
        description: 'Gains evasion',
        cooldown: 10000,
        initialCooldown: 5500,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 4 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 170, gold: { min: 34, max: 50 }, drops: [] },
    sprite: { image: '/enemies/summit-temple/unstable-construct.webp' },
  },
  {
    name: 'Purifying Guardian',
    boss: false,
    maxHp: 380,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Great Mace', hit: { physical: 24 }, hits: 1, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'purifying-guardian-purify',
        name: 'Purify',
        description: 'Removes all your positive effects, including Shield',
        cooldown: 8000,
        initialCooldown: 3000,
        effects: [],
        cleanse: EffectTarget.Opponent,
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 180, gold: { min: 36, max: 52 }, drops: [] },
    sprite: { image: '/enemies/summit-temple/purifying-guardian.webp' },
  },
  {
    name: 'Storm Emperor',
    boss: true,
    maxHp: 1000,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Immune,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Resistant,
    },
    weapon: {
      name: 'Storm Claw',
      hit: { physical: 14, element: { type: DamageType.Thunder, amount: 10 } },
      hits: 1,
      cooldown: 3000,
      initialCooldown: 3000,
    },
    skills: [
      {
        id: 'storm-emperor-wind-barrier',
        name: 'Wind Barrier',
        description: 'Gains evasion',
        cooldown: 10000,
        initialCooldown: 2000,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 4 }],
      },
      {
        id: 'storm-emperor-hurricane',
        name: 'Hurricane',
        description: 'Many Physical hits',
        cooldown: 12000,
        initialCooldown: 7000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 8 }, hits: 6 }],
      },
      {
        id: 'storm-emperor-thunder-retaliation',
        name: 'Thunder Retaliation',
        description: 'Strikes back with Thunder after taking several hits',
        cooldown: 9000,
        initialCooldown: 1000,
        effects: [
          {
            type: EffectType.Retaliation,
            target: EffectTarget.Self,
            afterHits: 6,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 40 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def, DefensiveWeakness.Agi],
    rewards: { xp: 400, gold: { min: 90, max: 130 }, drops: [] },
    sprite: { image: '/enemies/summit-temple/storm-emperor.webp' },
  },
]
