import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 36–40 (Moon's Interior), in stage order. HP, damage, timings, rewards, and skill
 * names are rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const moonInteriorMonsters: MonsterDefinition[] = [
  {
    name: 'Lunar Parasite',
    boss: false,
    maxHp: 800,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Absorb,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Leech Bite', hit: { physical: 26 }, hits: 1, cooldown: 2500, initialCooldown: 2500 },
    skills: [
      {
        id: 'lunar-parasite-lunar-venom',
        name: 'Lunar Venom',
        description: 'Poisons you',
        cooldown: 9000,
        initialCooldown: 3000,
        effects: [
          { type: EffectType.Poison, target: EffectTarget.Opponent, amountPerTick: 12, tickInterval: 1000, duration: 6000 },
        ],
      },
      {
        id: 'lunar-parasite-feeding-frenzy',
        name: 'Feeding Frenzy',
        description: 'Attacks faster',
        cooldown: 12000,
        initialCooldown: 5000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Self, multiplier: 1.5, duration: 5000 }],
      },
      {
        id: 'lunar-parasite-leech',
        name: 'Leech',
        description: 'Regenerates HP',
        cooldown: 14000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.Regeneration, target: EffectTarget.Self, amountPerTick: 15, tickInterval: 1000, duration: 5000 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 330, gold: { min: 62, max: 88 }, drops: [] },
    sprite: { image: '/enemies/moon-interior/lunar-parasite.webp' },
  },
  {
    name: 'Living Crystal',
    boss: false,
    maxHp: 850,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Immune,
    },
    weapon: { name: 'Crystal Spike', hit: { physical: 30 }, hits: 1, cooldown: 3200, initialCooldown: 3200 },
    skills: [
      {
        id: 'living-crystal-crystal-lattice',
        name: 'Crystal Lattice',
        description: 'Greatly reduces damage from each hit',
        cooldown: 12000,
        initialCooldown: 500,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 14, duration: 8000 }],
      },
      {
        id: 'living-crystal-discharge',
        name: 'Discharge',
        description: 'High damage Thunder attack',
        cooldown: 12000,
        initialCooldown: 7000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 50 } },
            hits: 1,
          },
        ],
      },
      {
        id: 'living-crystal-razor-facets',
        name: 'Razor Facets',
        description: 'Hurts you whenever you hit it',
        cooldown: 10000,
        initialCooldown: 1000,
        effects: [{ type: EffectType.Thorns, target: EffectTarget.Self, amount: 7, duration: 6000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 340, gold: { min: 64, max: 90 }, drops: [] },
    sprite: { image: '/enemies/moon-interior/living-crystal.webp' },
  },
  {
    name: 'Abyssal Maw',
    boss: false,
    maxHp: 900,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Devour', hit: { physical: 45 }, hits: 1, cooldown: 4000, initialCooldown: 4000 },
    skills: [
      {
        id: 'abyssal-maw-abyssal-curse',
        name: 'Abyssal Curse',
        description: 'Curses you',
        cooldown: 14000,
        initialCooldown: 4000,
        effects: [{ type: EffectType.Curse, target: EffectTarget.Opponent, duration: 5000 }],
      },
      {
        id: 'abyssal-maw-abyssal-pull',
        name: 'Abyssal Pull',
        description: 'Lowers your attack speed',
        cooldown: 12000,
        initialCooldown: 6000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Opponent, multiplier: 0.6, duration: 5000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 350, gold: { min: 66, max: 92 }, drops: [] },
    sprite: { image: '/enemies/moon-interior/abyssal-maw.webp' },
  },
  {
    name: 'Core Guardian',
    boss: false,
    maxHp: 950,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Absorb,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Resistant,
    },
    weapon: {
      name: 'Core Blade',
      hit: { physical: 24, element: { type: DamageType.Fire, amount: 16 } },
      hits: 1,
      cooldown: 3000,
      initialCooldown: 3000,
    },
    skills: [
      {
        id: 'core-guardian-core-plating',
        name: 'Core Plating',
        description: 'Greatly reduces damage from each hit',
        cooldown: 10000,
        initialCooldown: 500,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 16, duration: 5000 }],
      },
      {
        id: 'core-guardian-core-phase',
        name: 'Core Phase',
        description: 'Gains evasion',
        cooldown: 10000,
        initialCooldown: 5500,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 5 }],
      },
      {
        id: 'core-guardian-core-counter',
        name: 'Core Counter',
        description: 'Counterattacks after taking several hits',
        cooldown: 9000,
        initialCooldown: 1000,
        effects: [
          { type: EffectType.Retaliation, target: EffectTarget.Self, afterHits: 6, hit: { physical: 50 }, hits: 1 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 360, gold: { min: 68, max: 95 }, drops: [] },
    sprite: { image: '/enemies/moon-interior/core-guardian.webp' },
  },
  {
    name: 'Heart of the Moon',
    boss: true,
    maxHp: 2500,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Resisted,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Heartbeat', hit: { physical: 14 }, hits: 4, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'heart-of-the-moon-lunar-curse',
        name: 'Lunar Curse',
        description: 'Curses you',
        cooldown: 15000,
        initialCooldown: 5000,
        effects: [{ type: EffectType.Curse, target: EffectTarget.Opponent, duration: 6000 }],
      },
      {
        id: 'heart-of-the-moon-purge',
        name: 'Purge',
        description: 'Removes all your positive effects, including Shield',
        cooldown: 10000,
        initialCooldown: 3000,
        effects: [],
        cleanse: EffectTarget.Opponent,
      },
      {
        id: 'heart-of-the-moon-pulse-barrage',
        name: 'Pulse Barrage',
        description: 'Many heavy Physical hits',
        cooldown: 13000,
        initialCooldown: 9000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 18 }, hits: 5 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 900, gold: { min: 200, max: 280 }, drops: [] },
    sprite: { image: '/enemies/moon-interior/heart-of-the-moon.webp' },
  },
]
