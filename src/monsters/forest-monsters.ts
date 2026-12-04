import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 1–5 (Forest), in stage order. HP, damage, timings, and rewards are rough guesses;
 * DEF/AGI weaknesses are a first pass; material drops are not designed yet (see
 * `.documentation/monsters.md`).
 */
export const forestMonsters: MonsterDefinition[] = [
  {
    name: 'Slime',
    boss: false,
    maxHp: 20,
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
    weapon: { name: 'Tackle', hit: { physical: 2 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'slime-splash',
        name: 'Splash',
        description: 'Weak Ice attack',
        cooldown: 8000,
        initialCooldown: 5000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Ice, amount: 3 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 10, gold: { min: 3, max: 6 }, drops: [] },
    sprite: { image: '/enemies/forest/slime.webp', scale: 0.4 },
  },
  {
    name: 'Wild Boar',
    boss: false,
    maxHp: 28,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Tusk', hit: { physical: 3 }, hits: 1, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'wild-boar-charge',
        name: 'Charge',
        description: 'Heavy Physical attack',
        cooldown: 10000,
        initialCooldown: 8000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 7 }, hits: 1 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 14, gold: { min: 4, max: 8 }, drops: [] },
    sprite: { image: '/enemies/forest/wild-boar.webp', scale: 0.65 },
  },
  {
    name: 'Moss Boar',
    boss: false,
    maxHp: 38,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Tusk', hit: { physical: 4 }, hits: 1, cooldown: 3500, initialCooldown: 3500 },
    skills: [
      {
        id: 'moss-boar-trample',
        name: 'Trample',
        description: 'Heavy Physical attack',
        cooldown: 10000,
        initialCooldown: 9000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 9 }, hits: 1 }],
      },
      {
        id: 'moss-boar-static-moss',
        name: 'Static Moss',
        description: 'Thunder attack',
        cooldown: 7000,
        initialCooldown: 4000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 6 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 18, gold: { min: 5, max: 10 }, drops: [] },
    sprite: { image: '/enemies/forest/moss-boar.webp', scale: 0.8, groundOffset: 15 },
  },
  {
    name: 'Sporecap',
    boss: false,
    maxHp: 46,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Cap Bash', hit: { physical: 3 }, hits: 1, cooldown: 2500, initialCooldown: 2500 },
    skills: [
      {
        id: 'sporecap-spore-cloud',
        name: 'Spore Cloud',
        description: 'Poisons you',
        cooldown: 8000,
        initialCooldown: 3000,
        effects: [
          {
            type: EffectType.Poison,
            target: EffectTarget.Opponent,
            amountPerTick: 2,
            tickInterval: 1000,
            duration: 5000,
          },
        ],
      },
    ],
    defensiveWeaknesses: [],
    rewards: { xp: 24, gold: { min: 6, max: 12 }, drops: [] },
    sprite: { image: '/enemies/forest/sporecap.webp', scale: 0.55, groundOffset: 5 },
  },
  {
    name: 'Thorn Dryad',
    boss: true,
    maxHp: 90,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Resisted,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Thorn Lash', hit: { physical: 6 }, hits: 1, cooldown: 2200, initialCooldown: 2200 },
    skills: [
      {
        id: 'thorn-dryad-entangling-roots',
        name: 'Entangling Roots',
        description: 'Gains evasion, stuns you, and strikes',
        cooldown: 9000,
        initialCooldown: 6000,
        effects: [
          { type: EffectType.Agi, target: EffectTarget.Self, charges: 2 },
          { type: EffectType.Stun, target: EffectTarget.Opponent, duration: 1000 },
          { type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 12 }, hits: 1 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 50, gold: { min: 15, max: 25 }, drops: [] },
    sprite: { image: '/enemies/forest/thorn-dryad.webp', scale: 1.2, groundOffset: 45 },
  },
]
