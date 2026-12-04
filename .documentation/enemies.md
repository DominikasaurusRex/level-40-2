# Level 40 2 — Enemies

The monster for each stage. Areas, bosses, and the story come from
`level40-2-story-progression.md`, which takes precedence. This document supersedes the original
roster in `level40-system-documentation/06-enemies.md`.

The monster for every stage (1–42) is decided. Elemental weaknesses and resistances, attacks and
mechanics, and Poison/Stun responses are in `enemies-status.md`, which is the up-to-date source for
them. Stats, DEF/AGI weaknesses, material drops, and the exact skills are still to be designed. The
original Level 40 values are a reference only.

## Monster definition rules

Settled:

- **Model:** monsters and the player share only a combat core (HP, Shield, DEF, AGI, statuses,
  damage and status responses, effects, damage resolution). A monster has its own definition on top
  of it: one basic attack, up to three skills fired by cooldown and AI conditions, rewards, sprite,
  boss marker, and DEF/AGI weaknesses. This replaces the original rule that both share one
  combatant model.
- **Weak to DEF / weak to AGI** is handwritten per monster. It is not derived from the attacks.
- **Skill ids** are handwritten as `<monster-id>-<skill-id>` (for example
  `stone-tortoise-stone-shell`), so every id is unique across all monsters and the save can record
  seen skills by skill id alone.
- **Skill descriptions** are handwritten per skill (for example "High damage Thunder attack"). They
  are not generated from the skill's effects.
- **Rewards:**
  - **XP** is a fixed amount per monster.
  - **Gold** is a range (minimum to maximum) per kill.
  - **Materials** each drop with a chance and an **amount** per monster, so stronger monsters are
    better material farms. The Library shows only which materials a monster *can* drop, never the
    chance or amount.
- **Bosses** are every fifth stage (5, 10, 15, ...). A monster's data marks it as a boss, and the
  Library reads that marker to show a boss icon next to its name.
- **Damage responses** are written out for all four damage types (Physical, Fire, Ice, Thunder),
  even when most are Normal.
- **Status responses** exist only for **Poison** and **Stun**, and both are always written out. Curse
  and the self-applied statuses have no response.
- **Status responses** are Normal, Resistant, Immune, or **Vulnerable**.
- **Skill timing:** every skill has an **initial cooldown** in addition to its cooldown. It is how
  long the skill waits at the start of a fight before its first use; after that the normal cooldown
  applies. Example: the Stone Tortoise waits about 2 seconds before its first Stone Shell, then uses
  it every 8 seconds. This replaces the original `startsReady` and `initialDelay`.

- **Skills** use the effects, cleansing actions, and conditions defined in
  `level40-2-balance-progression.md`. A skill can wait in a ready state until its condition holds
  instead of firing exactly on cooldown.

## Stage order

Sprites live in `public/enemies/<area>/`. Monster data lives in `src/monsters/<area>-monsters.ts`
(`forest-monsters.ts` for stages 1–5, `cave-monsters.ts` for stages 6–10), in the Level 40 2 shape
with placeholder numbers. Stages 11–42 have no sprites or monster data yet.

### Stages 1–5: Field + Forest

| Stage | Monster | Sprite | Original Level 40 source |
| ---: | --- | --- | --- |
| 1 | Slime | `forest/slime.webp` | Field, level 1 |
| 2 | Wild Boar | `forest/wild-boar.webp` | Field, level 3 |
| 3 | Moss Boar | `forest/moss-boar.webp` | Forest, level 9 |
| 4 | Sporecap | `forest/sporecap.webp` | Forest, level 7 |
| 5 | Thorn Dryad | `forest/thorn-dryad.webp` | Forest, level 10 (boss) |

### Stages 6–10: Cave

| Stage | Monster | Sprite | Original Level 40 source |
| ---: | --- | --- | --- |
| 6 | Cave Bat | `cave/cave-bat.webp` | Cave, level 11 |
| 7 | Stone Tortoise | `cave/stone-tortoise.webp` | Cave, level 12 |
| 8 | Ankylosaur | `cave/ankylosaur.webp` | Wasteland, level 18 |
| 9 | Cave Mantis | `cave/cave-mantis.webp` | Cave, level 14 |
| 10 | Sauropod | `cave/sauropod.webp` | Wasteland, level 19 |

### Skill changes decided so far

The other monsters' skills are not reworked yet.

| Monster | Skill | Level 40 2 version |
| --- | --- | --- |
| Sporecap | Spore Cloud | Applies **Poison** (was the old healing-reduction Curse). |
| Stone Tortoise | Stone Shell | **Physical Barrier with full immunity** (was a DEF pool). |
| Ankylosaur | Spiked Tail | Damage plus **Poison** (was Bleed). |
| Ankylosaur | Harden | **Resisting Barrier** (×0.5) against **Fire, Ice, and Thunder** (was a DEF pool). Covering all three elements may prove too strong this early; revisit in balancing. |

Values, durations, and cooldowns are balancing work.

### Stages 11–42

Names from stage 11 onward are provisional combat concepts until the actual creatures are selected.
No sprites yet.

| Stage | Area | Monster |
| ---: | --- | --- |
| 11 | Volcano | Magma Dweller |
| 12 | Volcano | Obsidian Armor |
| 13 | Volcano | Frenzied Hunter |
| 14 | Volcano | Crystal Parasite |
| 15 | Volcano | Ash Phoenix (boss) |
| 16 | Stormy Mountain Exterior | Snow Crawler |
| 17 | Stormy Mountain Exterior | Lightning Wisp |
| 18 | Stormy Mountain Exterior | Ice Raptor |
| 19 | Stormy Mountain Exterior | Thunder Beast |
| 20 | Stormy Mountain Exterior | Magma Titan (boss) |
| 21 | Storm Temple | Ancient Construct |
| 22 | Storm Temple | Counterattacking Sentinel |
| 23 | Storm Temple | Unstable Construct |
| 24 | Storm Temple | Purifying Guardian |
| 25 | Storm Temple | Storm Emperor (boss) |
| 26 | Ruined Space Temple | Shattered Guardian |
| 27 | Ruined Space Temple | Astral Mimic |
| 28 | Ruined Space Temple | Void Parasite |
| 29 | Ruined Space Temple | Living Constellation |
| 30 | Ruined Space Temple | Eclipse Guardian (boss) |
| 31 | Moon Surface | Lunar Burrower |
| 32 | Moon Surface | Crystal Scorpion |
| 33 | Moon Surface | Meteor Beast |
| 34 | Moon Surface | Lunar Phantom |
| 35 | Moon Surface | Lunar Leviathan (boss) |
| 36 | Moon Interior & Core | Lunar Parasite |
| 37 | Moon Interior & Core | Living Crystal |
| 38 | Moon Interior & Core | Abyssal Maw |
| 39 | Moon Interior & Core | Core Guardian |
| 40 | Moon Interior & Core | Heart of the Moon (boss) |
| 41 | Superboss | Moon's Shadow |
| 42 | Superboss | The Moon |
