import { DamageResponse, DamageType, StatusResponse } from '@/combat/damage'
import { EffectTarget, EffectType } from '@/combat/skill-effect'
import { DefensiveWeakness, type MonsterDefinition } from '@/monsters/monster-definition'

/**
 * TODO: Stages 26–30 (Floating Temple), in stage order. HP, damage, timings, rewards, and skill
 * names are rough guesses and DEF/AGI weaknesses a first pass; material drops and sprites are not done yet (see
 * `.documentation/monsters.md`).
 */
export const floatingTempleMonsters: MonsterDefinition[] = [
  {
    name: 'Shattered Guardian',
    boss: false,
    maxHp: 450,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Normal,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Vulnerable,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Resistant,
    },
    weapon: { name: 'Shattered Blade', hit: { physical: 30 }, hits: 1, cooldown: 4000, initialCooldown: 4000 },
    skills: [
      {
        id: 'shattered-guardian-jagged-shards',
        name: 'Jagged Shards',
        description: 'Hurts you whenever you hit it',
        cooldown: 10000,
        initialCooldown: 1000,
        effects: [{ type: EffectType.Thorns, target: EffectTarget.Self, amount: 4, duration: 6000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 200, gold: { min: 40, max: 60 }, drops: [] },
    sprite: { image: '/enemies/floating-temple/shattered-guardian.webp' },
  },
  {
    name: 'Astral Mimic',
    boss: false,
    maxHp: 480,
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
    weapon: { name: 'Mimic Strike', hit: { physical: 22 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'astral-mimic-fire-form',
        name: 'Fire Form',
        description: 'Absorbs Fire, weak to Ice, resists Thunder',
        cooldown: 12000,
        initialCooldown: 0,
        effects: [
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Fire], response: DamageResponse.Absorb, duration: 4000 },
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Ice], response: DamageResponse.Vulnerable, duration: 4000 },
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Thunder], response: DamageResponse.Resisted, duration: 4000 },
        ],
      },
      {
        id: 'astral-mimic-ice-form',
        name: 'Ice Form',
        description: 'Absorbs Ice, weak to Thunder, resists Fire',
        cooldown: 12000,
        initialCooldown: 4000,
        effects: [
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Ice], response: DamageResponse.Absorb, duration: 4000 },
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Thunder], response: DamageResponse.Vulnerable, duration: 4000 },
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Fire], response: DamageResponse.Resisted, duration: 4000 },
        ],
      },
      {
        id: 'astral-mimic-thunder-form',
        name: 'Thunder Form',
        description: 'Absorbs Thunder, weak to Fire, resists Ice',
        cooldown: 12000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Thunder], response: DamageResponse.Absorb, duration: 4000 },
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Fire], response: DamageResponse.Vulnerable, duration: 4000 },
          { type: EffectType.DamageResponse, target: EffectTarget.Self, damageTypes: [DamageType.Ice], response: DamageResponse.Resisted, duration: 4000 },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 210, gold: { min: 42, max: 62 }, drops: [] },
    sprite: { image: '/enemies/floating-temple/astral-mimic.webp' },
  },
  {
    name: 'Void Parasite',
    boss: false,
    maxHp: 500,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Vulnerable,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Immune,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Void Sting', hit: { physical: 16 }, hits: 1, cooldown: 2500, initialCooldown: 2500 },
    skills: [
      {
        id: 'void-parasite-void-venom',
        name: 'Void Venom',
        description: 'Poisons you',
        cooldown: 9000,
        initialCooldown: 3000,
        effects: [
          { type: EffectType.Poison, target: EffectTarget.Opponent, amountPerTick: 6, tickInterval: 1000, duration: 6000 },
        ],
      },
      {
        id: 'void-parasite-void-drag',
        name: 'Void Drag',
        description: 'Lowers your attack speed',
        cooldown: 12000,
        initialCooldown: 6000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Opponent, multiplier: 0.6, duration: 5000 }],
      },
      {
        id: 'void-parasite-void-feast',
        name: 'Void Feast',
        description: 'Regenerates HP',
        cooldown: 14000,
        initialCooldown: 8000,
        effects: [
          { type: EffectType.Regeneration, target: EffectTarget.Self, amountPerTick: 10, tickInterval: 1000, duration: 5000 },
        ],
      },
    ],
    defensiveWeaknesses: [],
    rewards: { xp: 220, gold: { min: 44, max: 64 }, drops: [] },
    sprite: { image: '/enemies/floating-temple/void-parasite.webp' },
  },
  {
    name: 'Living Constellation',
    boss: false,
    maxHp: 520,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Vulnerable,
      thunder: DamageResponse.Absorb,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: {
      name: 'Star Shards',
      hit: { physical: 0, element: { type: DamageType.Thunder, amount: 8 } },
      hits: 3,
      cooldown: 2500,
      initialCooldown: 2500,
    },
    skills: [
      {
        id: 'living-constellation-starlight-rush',
        name: 'Starlight Rush',
        description: 'Attacks faster',
        cooldown: 12000,
        initialCooldown: 3000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Self, multiplier: 1.5, duration: 5000 }],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Def],
    rewards: { xp: 230, gold: { min: 46, max: 66 }, drops: [] },
    sprite: { image: '/enemies/floating-temple/living-constellation.webp' },
  },
  {
    name: 'Eclipse Guardian',
    boss: true,
    maxHp: 1100,
    damageResponses: {
      physical: DamageResponse.Normal,
      fire: DamageResponse.Resisted,
      ice: DamageResponse.Resisted,
      thunder: DamageResponse.Normal,
    },
    statusResponses: {
      poison: StatusResponse.Normal,
      stun: StatusResponse.Normal,
    },
    weapon: { name: 'Eclipse Blade', hit: { physical: 24 }, hits: 1, cooldown: 3000, initialCooldown: 3000 },
    skills: [
      {
        id: 'eclipse-guardian-eclipse-curse',
        name: 'Eclipse Curse',
        description: 'Curses you',
        cooldown: 14000,
        initialCooldown: 5000,
        effects: [{ type: EffectType.Curse, target: EffectTarget.Opponent, duration: 5000 }],
      },
      {
        id: 'eclipse-guardian-eclipse-rush',
        name: 'Eclipse Rush',
        description: 'Attacks faster',
        cooldown: 12000,
        initialCooldown: 3000,
        effects: [{ type: EffectType.AttackSpeed, target: EffectTarget.Self, multiplier: 1.4, duration: 5000 }],
      },
      {
        id: 'eclipse-guardian-eclipse-strike',
        name: 'Eclipse Strike',
        description: 'High damage Thunder attack',
        cooldown: 13000,
        initialCooldown: 9000,
        effects: [
          {
            type: EffectType.Damage,
            target: EffectTarget.Opponent,
            hit: { physical: 0, element: { type: DamageType.Thunder, amount: 55 } },
            hits: 1,
          },
        ],
      },
    ],
    defensiveWeaknesses: [DefensiveWeakness.Agi],
    rewards: { xp: 500, gold: { min: 110, max: 160 }, drops: [] },
    sprite: { image: '/enemies/floating-temple/eclipse-guardian.webp' },
  },
]
