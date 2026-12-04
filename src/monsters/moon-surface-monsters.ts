import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 31–35 (Moon's Surface), in stage order. HP, damage, timings, rewards, and skill names
 * are rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const moonSurfaceMonsters: MonsterDefinition[] = [
  {
    name: 'Lunar Burrower',
    boss: false,
    maxHp: 600,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Burrow Claw', hit: { physical: 30 }, hits: 1, cooldown: 3200, initialCooldown: 3200 },
    skills: [
      {
        id: 'lunar-burrower-burrow',
        name: 'Burrow',
        description: 'Becomes immune to Physical damage',
        cooldown: 9000,
        initialCooldown: 2000,
        effects: [
          {
            type: EffectType.DamageResponse,
            target: EffectTarget.Self,
            damageTypes: [DamageType.Physical],
            response: DamageResponse.Immune,
            duration: 3000,
          },
        ],
      },
      {
        id: 'lunar-burrower-ambush',
        name: 'Ambush',
        description: 'Stuns you and hits hard',
        cooldown: 11000,
        initialCooldown: 6000,
        effects: [
          { type: EffectType.Stun, target: EffectTarget.Opponent, duration: 1500 },
          { type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 25 }, hits: 1 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 260, gold: { min: 50, max: 72 }, drops: [] },
    sprite: { image: '/enemies/moon-surface/lunar-burrower.webp' },
  },
  {
    name: 'Crystal Scorpion',
    boss: false,
    maxHp: 640,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Resisted,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Crystal Claw', hit: { physical: 22 }, hits: 1, cooldown: 2800, initialCooldown: 2800 },
    skills: [
      {
        id: 'crystal-scorpion-crystal-venom',
        name: 'Crystal Venom',
        description: 'Physical attack that poisons you',
        cooldown: 9000,
        initialCooldown: 4000,
        effects: [
          { type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 10 }, hits: 1 },
          { type: EffectType.Poison, target: EffectTarget.Opponent, amountPerTick: 8, tickInterval: 1000, duration: 5000 },
        ],
      },
      {
        id: 'crystal-scorpion-charged-tail',
        name: 'Charged Tail',
        description: 'High damage Thunder attack',
        cooldown: 11000,
        initialCooldown: 7000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 35 } },
            hits: 1,
          },
        ],
      },
      {
        id: 'crystal-scorpion-crystal-spines',
        name: 'Crystal Spines',
        description: 'Hurts you whenever you hit it',
        cooldown: 10000,
        initialCooldown: 1000,
        effects: [{ type: EffectType.Thorns, target: EffectTarget.Self, amount: 5, duration: 6000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 270, gold: { min: 52, max: 75 }, drops: [] },
    sprite: { image: '/enemies/moon-surface/crystal-scorpion.webp' },
  },
  {
    name: 'Meteor Beast',
    boss: false,
    maxHp: 700,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Meteor Horn', hit: { physical: 32 }, hits: 1, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'meteor-beast-meteor-plating',
        name: 'Meteor Plating',
        description: 'Greatly reduces damage from each hit',
        cooldown: 12000,
        initialCooldown: 500,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 12, duration: 8000 }],
      },
      {
        id: 'meteor-beast-meteor-burst',
        name: 'Meteor Burst',
        description: 'Devastating Fire attack',
        cooldown: 14000,
        initialCooldown: 9000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Fire, amount: 60 } },
            hits: 1,
          },
        ],
      },
      {
        id: 'meteor-beast-meteor-counter',
        name: 'Meteor Counter',
        description: 'Counterattacks after taking several hits',
        cooldown: 9000,
        initialCooldown: 1000,
        effects: [
          { type: EffectType.Retaliation, target: EffectTarget.Self, afterHits: 6, hit: { physical: 45 }, hits: 1 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 290, gold: { min: 55, max: 80 }, drops: [] },
    sprite: { image: '/enemies/moon-surface/meteor-beast.webp' },
  },
  {
    name: 'Lunar Phantom',
    boss: false,
    maxHp: 620,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Normal,
    },
    weapon: {
      name: 'Chill Touch',
      hit: { physical: 0, element: { type: DamageType.Ice, amount: 24 } },
      hits: 1,
      cooldown: 2800,
      initialCooldown: 2800,
    },
    skills: [
      {
        id: 'lunar-phantom-phantom-curse',
        name: 'Phantom Curse',
        description: 'Curses you',
        cooldown: 14000,
        initialCooldown: 4000,
        effects: [{ type: EffectType.Curse, target: EffectTarget.Opponent, duration: 5000 }],
      },
      {
        id: 'lunar-phantom-fade',
        name: 'Fade',
        description: 'Gains evasion',
        cooldown: 9000,
        initialCooldown: 2000,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 4 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 280, gold: { min: 54, max: 78 }, drops: [] },
    sprite: { image: '/enemies/moon-surface/lunar-phantom.webp' },
  },
  {
    name: 'Lunar Leviathan',
    boss: true,
    maxHp: 1800,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Tidal Crush', hit: { physical: 16 }, hits: 3, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'lunar-leviathan-lunar-tide',
        name: 'Lunar Tide',
        description: 'Removes all your positive effects, including Shield',
        cooldown: 10000,
        initialCooldown: 4000,
        effects: [],
        cleanse: EffectTarget.Opponent,
      },
      {
        id: 'lunar-leviathan-moonlit-mending',
        name: 'Moonlit Mending',
        description: 'Regenerates HP',
        cooldown: 14000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.Regeneration, target: EffectTarget.Self, amountPerTick: 20, tickInterval: 1000, duration: 5000 },
        ],
      },
      {
        id: 'lunar-leviathan-leviathan-crush',
        name: 'Leviathan Crush',
        description: 'Many heavy Physical hits',
        cooldown: 13000,
        initialCooldown: 9000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 25 }, hits: 4 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 650, gold: { min: 140, max: 200 }, drops: [] },
    sprite: { image: '/enemies/moon-surface/lunar-leviathan.webp' },
  },
]
