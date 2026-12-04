import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 11–15 (Volcano), in stage order. HP, damage, timings, rewards, and skill names are
 * rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const volcanoMonsters: MonsterDefinition[] = [
  {
    name: 'Magma Dweller',
    boss: false,
    maxHp: 125,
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
    weapon: { name: 'Claw', hit: { physical: 9 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'magma-dweller-magma-spit',
        name: 'Magma Spit',
        description: 'Physical and Fire attack',
        cooldown: 8000,
        initialCooldown: 4000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 4, element: { type: DamageType.Fire, amount: 10 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 70, gold: { min: 16, max: 26 }, drops: [] },
    sprite: { image: '/enemies/volcano/magma-dweller.webp' },
  },
  {
    name: 'Obsidian Armor',
    boss: false,
    maxHp: 150,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Obsidian Fist', hit: { physical: 12 }, hits: 1, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'obsidian-armor-obsidian-plating',
        name: 'Obsidian Plating',
        description: 'Greatly reduces damage from each hit',
        cooldown: 10000,
        initialCooldown: 500,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 6, duration: 8000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 80, gold: { min: 18, max: 28 }, drops: [] },
    sprite: { image: '/enemies/volcano/obsidian-armor.webp' },
  },
  {
    name: 'Frenzied Hunter',
    boss: false,
    maxHp: 135,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Claws', hit: { physical: 4 }, hits: 2, cooldown: 1500, initialCooldown: 1500 },
    skills: [
      {
        id: 'frenzied-hunter-frenzy',
        name: 'Frenzy',
        description: 'Attacks faster',
        cooldown: 12000,
        initialCooldown: 3000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Self, multiplier: 1.5, duration: 5000 }],
      },
      {
        id: 'frenzied-hunter-shock-fang',
        name: 'Shock Fang',
        description: 'Rapid Physical and Thunder hits',
        cooldown: 7000,
        initialCooldown: 5000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 2, element: { type: DamageType.Thunder, amount: 5 } },
            hits: 3,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 85, gold: { min: 20, max: 30 }, drops: [] },
    sprite: { image: '/enemies/volcano/frenzied-hunter.webp' },
  },
  {
    name: 'Crystal Parasite',
    boss: false,
    maxHp: 145,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Crystal Sting', hit: { physical: 10 }, hits: 1, cooldown: 2800, initialCooldown: 2800 },
    skills: [
      {
        id: 'crystal-parasite-crystal-shell',
        name: 'Crystal Shell',
        description: 'Absorbs Ice and Thunder damage',
        cooldown: 9000,
        initialCooldown: 3000,
        effects: [
          {
            type: EffectType.DamageResponse,
            target: EffectTarget.Self,
            damageTypes: [DamageType.Ice, DamageType.Thunder],
            response: DamageResponse.Absorb,
            duration: 4000,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 90, gold: { min: 20, max: 32 }, drops: [] },
    sprite: { image: '/enemies/volcano/crystal-parasite.webp' },
  },
  {
    name: 'Ash Phoenix',
    boss: true,
    maxHp: 380,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Absorb,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Immune,
    },
    weapon: {
      name: 'Flame Talon',
      hit: { physical: 6, element: { type: DamageType.Fire, amount: 10 } },
      hits: 1,
      cooldown: 3000,
      initialCooldown: 3000,
    },
    skills: [
      {
        id: 'ash-phoenix-ash-veil',
        name: 'Ash Veil',
        description: 'Gains evasion',
        cooldown: 10000,
        initialCooldown: 2000,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 3 }],
      },
      {
        id: 'ash-phoenix-rebirth-flames',
        name: 'Rebirth Flames',
        description: 'Regenerates HP',
        cooldown: 14000,
        initialCooldown: 8000,
        effects: [
          {
            type: EffectType.Regeneration,
            target: EffectTarget.Self,
            amountPerTick: 8,
            tickInterval: 1000,
            duration: 5000,
          },
        ],
      },
      {
        id: 'ash-phoenix-inferno',
        name: 'Inferno',
        description: 'High damage Fire attack',
        cooldown: 11000,
        initialCooldown: 7000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Fire, amount: 30 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 200, gold: { min: 50, max: 75 }, drops: [] },
    sprite: { image: '/enemies/volcano/ash-phoenix.webp' },
  },
]
