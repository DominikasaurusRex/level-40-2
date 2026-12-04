import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 41–42 (Superbosses), in stage order. HP, damage, timings, rewards, and skill names
 * are rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const superbossMonsters: MonsterDefinition[] = [
  {
    name: "Moon's Shadow",
    boss: true,
    maxHp: 3500,
    damageResponses: {
      physical: DamageResponse.Resisted,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Shadow Claw', hit: { physical: 50 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'moons-shadow-shadow-curse',
        name: 'Shadow Curse',
        description: 'Curses you',
        cooldown: 14000,
        initialCooldown: 4000,
        effects: [{ type: EffectType.Curse, target: EffectTarget.Opponent, duration: 6000 }],
      },
      {
        id: 'moons-shadow-shadow-step',
        name: 'Shadow Step',
        description: 'Gains evasion',
        cooldown: 9000,
        initialCooldown: 2000,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 5 }],
      },
      {
        id: 'moons-shadow-shadow-thunder',
        name: 'Shadow Thunder',
        description: 'Strikes back with Thunder after taking several hits',
        cooldown: 8000,
        initialCooldown: 1000,
        effects: [
          {
            type: EffectType.Retaliation,
            target: EffectTarget.Self,
            afterHits: 5,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 70 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 1500, gold: { min: 300, max: 400 }, drops: [] },
    sprite: { image: '/enemies/superbosses/moons-shadow.webp' },
  },
  {
    name: 'The Moon',
    boss: true,
    maxHp: 5000,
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
    weapon: { name: 'Lunar Gravity', hit: { physical: 22 }, hits: 4, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'the-moon-eclipse-purge',
        name: 'Eclipse Purge',
        description: 'Removes all your positive effects, including Shield',
        cooldown: 10000,
        initialCooldown: 3000,
        effects: [],
        cleanse: EffectTarget.Opponent,
      },
      {
        id: 'the-moon-lunar-renewal',
        name: 'Lunar Renewal',
        description: 'Regenerates HP',
        cooldown: 15000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.Regeneration, target: EffectTarget.Self, amountPerTick: 40, tickInterval: 1000, duration: 5000 },
        ],
      },
      {
        id: 'the-moon-moonfall',
        name: 'Moonfall',
        description: 'Devastating Physical barrage',
        cooldown: 14000,
        initialCooldown: 10000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 35 }, hits: 6 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 2500, gold: { min: 500, max: 700 }, drops: [] },
    sprite: { image: '/enemies/superbosses/the-moon.webp' },
  },
]
