import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 16–20 (Storm Mountain), in stage order. HP, damage, timings, rewards, and skill names
 * are rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const stormMountainMonsters: MonsterDefinition[] = [
  {
    name: 'Snow Crawler',
    boss: false,
    maxHp: 200,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Normal,
    },
    weapon: {
      name: 'Frost Bite',
      hit: { physical: 8, element: { type: DamageType.Ice, amount: 6 } },
      hits: 1,
      cooldown: 3000,
      initialCooldown: 3000,
    },
    skills: [
      {
        id: 'snow-crawler-frost-shell',
        name: 'Frost Shell',
        description: 'Reduces damage from each hit',
        cooldown: 10000,
        initialCooldown: 1000,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 4, duration: 6000 }],
      },
      {
        id: 'snow-crawler-numbing-frost',
        name: 'Numbing Frost',
        description: 'Lowers your attack speed',
        cooldown: 12000,
        initialCooldown: 5000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Opponent, multiplier: 0.6, duration: 5000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 110, gold: { min: 24, max: 36 }, drops: [] },
    sprite: { image: '/enemies/storm-mountain/snow-crawler.webp' },
  },
  {
    name: 'Lightning Wisp',
    boss: false,
    maxHp: 120,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Immune,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Immune,
    },
    weapon: {
      name: 'Spark',
      hit: { physical: 0, element: { type: DamageType.Thunder, amount: 12 } },
      hits: 1,
      cooldown: 2500,
      initialCooldown: 2500,
    },
    skills: [
      {
        id: 'lightning-wisp-flicker',
        name: 'Flicker',
        description: 'Gains evasion',
        cooldown: 7000,
        initialCooldown: 1000,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 3 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 115, gold: { min: 25, max: 38 }, drops: [] },
    sprite: { image: '/enemies/storm-mountain/lightning-wisp.webp' },
  },
  {
    name: 'Ice Raptor',
    boss: false,
    maxHp: 230,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: {
      name: 'Ice Claws',
      hit: { physical: 4, element: { type: DamageType.Ice, amount: 3 } },
      hits: 2,
      cooldown: 1800,
      initialCooldown: 1800,
    },
    skills: [
      {
        id: 'ice-raptor-hunting-rush',
        name: 'Hunting Rush',
        description: 'Attacks faster',
        cooldown: 12000,
        initialCooldown: 3000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Self, multiplier: 1.5, duration: 5000 }],
      },
      {
        id: 'ice-raptor-frost-rend',
        name: 'Frost Rend',
        description: 'Many Physical and Ice hits',
        cooldown: 8000,
        initialCooldown: 6000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 5, element: { type: DamageType.Ice, amount: 4 } },
            hits: 3,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 120, gold: { min: 26, max: 40 }, drops: [] },
    sprite: { image: '/enemies/storm-mountain/ice-raptor.webp' },
  },
  {
    name: 'Thunder Beast',
    boss: false,
    maxHp: 260,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Resisted,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Maul', hit: { physical: 14 }, hits: 1, cooldown: 3200, initialCooldown: 3200 },
    skills: [
      {
        id: 'thunder-beast-storm-surge',
        name: 'Storm Surge',
        description: 'Attacks faster',
        cooldown: 13000,
        initialCooldown: 4000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Self, multiplier: 1.4, duration: 5000 }],
      },
      {
        id: 'thunder-beast-thunder-slam',
        name: 'Thunder Slam',
        description: 'Stuns you with a Thunder strike',
        cooldown: 11000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.Stun, target: EffectTarget.Opponent, duration: 1200 },
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 6, element: { type: DamageType.Thunder, amount: 14 } },
            hits: 1,
          },
        ],
      },
      {
        id: 'thunder-beast-thunder-burst',
        name: 'Thunder Burst',
        description: 'High damage Thunder attack',
        cooldown: 14000,
        initialCooldown: 10000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 30 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 130, gold: { min: 28, max: 42 }, drops: [] },
    sprite: { image: '/enemies/storm-mountain/thunder-beast.webp' },
  },
  {
    name: 'Magma Titan',
    boss: true,
    maxHp: 650,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: {
      name: 'Molten Fist',
      hit: { physical: 16, element: { type: DamageType.Fire, amount: 8 } },
      hits: 1,
      cooldown: 3500,
      initialCooldown: 3500,
    },
    skills: [
      {
        id: 'magma-titan-magma-crust',
        name: 'Magma Crust',
        description: 'Greatly reduces damage from each hit',
        cooldown: 12000,
        initialCooldown: 500,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 8, duration: 8000 }],
      },
      {
        id: 'magma-titan-eruption',
        name: 'Eruption',
        description: 'Devastating Fire attack',
        cooldown: 15000,
        initialCooldown: 10000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Fire, amount: 50 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 300, gold: { min: 70, max: 100 }, drops: [] },
    sprite: { image: '/enemies/storm-mountain/magma-titan.webp' },
  },
]
