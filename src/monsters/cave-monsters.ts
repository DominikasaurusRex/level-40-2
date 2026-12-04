import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 6–10 (Cave), in stage order. HP, damage, timings, and rewards are rough guesses;
 * DEF/AGI weaknesses are a first pass; material drops are not designed yet (see
 * `.documentation/monsters.md`).
 */
export const caveMonsters: MonsterDefinition[] = [
  {
    name: 'Cave Bat',
    boss: false,
    maxHp: 60,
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
    weapon: { name: 'Bite', hit: { physical: 3 }, hits: 1, cooldown: 1200, initialCooldown: 1200 },
    skills: [
      {
        id: 'cave-bat-evasive-flight',
        name: 'Evasive Flight',
        description: 'Gains evasion',
        cooldown: 8000,
        initialCooldown: 3000,
        effects: [{ type: EffectType.Agi, target: EffectTarget.Self, charges: 2 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 32, gold: { min: 8, max: 14 }, drops: [] },
    sprite: { image: '/enemies/cave/cave-bat.webp', scale: 0.55, groundOffset: 135 },
  },
  {
    name: 'Stone Tortoise',
    boss: false,
    maxHp: 85,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Resisted,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Immune,
    },
    weapon: { name: 'Bite', hit: { physical: 6 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'stone-tortoise-stone-shell',
        name: 'Stone Shell',
        description: 'Becomes immune to Physical damage',
        cooldown: 8000,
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
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 40, gold: { min: 10, max: 16 }, drops: [] },
    sprite: { image: '/enemies/cave/stone-tortoise.webp', scale: 0.75, groundOffset: 15 },
  },
  {
    name: 'Ankylosaur',
    boss: false,
    maxHp: 110,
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
    weapon: { name: 'Tail Club', hit: { physical: 8 }, hits: 1, cooldown: 3200, initialCooldown: 3200 },
    skills: [
      {
        id: 'ankylosaur-harden',
        name: 'Harden',
        description: 'Resists Fire, Ice, and Thunder damage',
        cooldown: 8000,
        initialCooldown: 2000,
        effects: [
          {
            type: EffectType.DamageResponse,
            target: EffectTarget.Self,
            damageTypes: [DamageType.Fire, DamageType.Ice, DamageType.Thunder],
            response: DamageResponse.Resisted,
            duration: 4000,
          },
        ],
      },
      {
        id: 'ankylosaur-spiked-tail',
        name: 'Spiked Tail',
        description: 'Physical attack that poisons you',
        cooldown: 9000,
        initialCooldown: 7000,
        effects: [
          { type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 14 }, hits: 1 },
          {
            type: EffectType.Poison,
            target: EffectTarget.Opponent,
            amountPerTick: 3,
            tickInterval: 1000,
            duration: 4000,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 50, gold: { min: 12, max: 20 }, drops: [] },
    sprite: { image: '/enemies/cave/ankylosaur.webp', scale: 0.9, groundOffset: -8 },
  },
  {
    name: 'Cave Mantis',
    boss: false,
    maxHp: 100,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Absorb,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Resistant,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Scythe Arms', hit: { physical: 3 }, hits: 2, cooldown: 1800, initialCooldown: 1800 },
    skills: [
      {
        id: 'cave-mantis-flurry',
        name: 'Flurry',
        description: 'Many quick Physical hits',
        cooldown: 6500,
        initialCooldown: 5000,
        effects: [{ type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 4 }, hits: 3 }],
      },
      {
        id: 'cave-mantis-ember-slash',
        name: 'Ember Slash',
        description: 'Physical and Fire attack',
        cooldown: 9000,
        initialCooldown: 7000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 3, element: { type: DamageType.Fire, amount: 8 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 60, gold: { min: 14, max: 22 }, drops: [] },
    sprite: { image: '/enemies/cave/cave-mantis.webp', scale: 0.75, groundOffset: 15 },
  },
  {
    name: 'Sauropod',
    boss: true,
    maxHp: 220,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Normal,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Stamp', hit: { physical: 12 }, hits: 1, cooldown: 4000, initialCooldown: 4000 },
    skills: [
      {
        id: 'sauropod-thick-hide',
        name: 'Thick Hide',
        description: 'Greatly reduces damage from each hit',
        cooldown: 12000,
        initialCooldown: 1000,
        effects: [{ type: EffectType.Def, target: EffectTarget.Self, amount: 4, duration: 6000 }],
      },
      {
        id: 'sauropod-stomp',
        name: 'Stomp',
        description: 'Stuns you and hits hard',
        cooldown: 10000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.Stun, target: EffectTarget.Opponent, duration: 1500 },
          { type: EffectType.Damage, target: EffectTarget.Opponent, hit: { physical: 26 }, hits: 1 },
        ],
      },
      {
        id: 'sauropod-thunder-roar',
        name: 'Thunder Roar',
        description: 'High damage Thunder attack',
        cooldown: 11000,
        initialCooldown: 6000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 18 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 120, gold: { min: 30, max: 45 }, drops: [] },
    sprite: { image: '/enemies/cave/sauropod.webp', scale: 1, groundOffset: 1 },
  },
]
