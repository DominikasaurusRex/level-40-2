# Monsters

The monster definition rules and the roster for all 42 stages. Supersedes the original roster in
`level40-system-documentation/06-enemies.md`.

Areas and the story are in `story-and-areas.md`. The rules the monsters use (statuses, effects,
conditions, monster mechanics) are in `combat.md`.

## Definition rules

- **Model:** monsters and the player share only the combat core (HP, Shield, DEF, AGI, statuses,
  damage and status responses, effects, damage resolution). A monster has its own definition on top:
  **one basic attack**, **up to three skills** fired by cooldown and conditions, rewards, sprite, boss
  marker, and DEF/AGI weaknesses.
- **Damage responses** are written out for all four damage types (Physical, Fire, Ice, Thunder), even
  when most are Normal.
- **Status responses** exist only for **Poison** and **Stun** (Normal, Resistant, Immune, or
  Vulnerable), and both are always written out.
- **Weak to DEF / weak to AGI** is handwritten per monster. It is not derived from the attacks.
- **Skill ids** are handwritten as `<monster-id>-<skill-id>` (for example
  `stone-tortoise-stone-shell`), so every id is unique across all monsters and the save can record
  seen skills by skill id alone.
- **Skill descriptions** are handwritten per skill (for example "High damage Thunder attack"). They
  are not generated from the skill's effects.
- **Skill timing:** every skill has an **initial cooldown** and a cooldown (see `combat.md`).
  Example: the Stone Tortoise waits about 2 seconds before its first Stone Shell, then uses it every
  8 seconds. This replaces the original `startsReady` and `initialDelay`.
- **Rewards:**
  - **XP** is a fixed amount per monster.
  - **Gold** is a range (minimum to maximum) per kill.
  - **Materials** each drop with a chance and an **amount** per monster, so stronger monsters are
    better material farms.
- **Bosses** are every fifth stage (5, 10, 15, ...) plus the superbosses at stages 41 and 42. The
  monster's data marks it as a boss.

## Roster

Weakness = ×2, Resistance = ×0.5, Absorb = healing. Every damage type or status not listed is
**Normal**. No mechanics are assumed beyond those listed. Exact HP, damage, DEF, AGI, durations, and
cooldowns are balancing work. Names from stage 11 onward are provisional combat concepts until the
actual creatures are selected.

### Stages 1–5 — Forest

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 1 | Slime | Thunder | — | Physical, weak Ice attack | Normal | Normal |
| 2 | Wild Boar | — | — | Physical Charge | Normal | Normal |
| 3 | Moss Boar | — | — | Physical Trample, Thunder attack | Normal | Normal |
| 4 | Sporecap | Fire | — | Poison attacks | Immune | Normal |
| 5 | Thorn Dryad (Boss) | Fire | Ice, Thunder resist | AGI, Stun, Physical burst | Resistant | Normal |

### Stages 6–10 — Cave

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 6 | Cave Bat | Thunder | — | AGI, Physical attacks | Normal | Normal |
| 7 | Stone Tortoise | Ice | Thunder resist | Temporary Physical immunity | Normal | Immune |
| 8 | Ankylosaur | — | Fire resist | Poison attacks, temporary Fire/Ice/Thunder resistance | Normal | Normal |
| 9 | Cave Mantis | Ice | Fire absorb | Multi-hit Physical, Fire attack | Resistant | Normal |
| 10 | Sauropod (Boss) | Thunder | — | Heavy flat DEF, Stun, Physical and Thunder attacks | Normal | Resistant |

- **Stage 9:** The Cave Mantis's permanent Fire absorption is the early introduction of absorbing,
  where deactivating a weapon first pays off.

### Stages 11–15 — Volcano

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 11 | Magma Dweller | Ice | Fire resist | Physical and Fire attacks | Normal | Normal |
| 12 | Obsidian Armor | — | Fire resist | Heavy flat DEF, Physical attacks | Normal | Normal |
| 13 | Frenzied Hunter | Thunder | — | Haste, rapid Physical and Thunder attacks | Normal | Normal |
| 14 | Crystal Parasite | Fire, Ice | Temporary Ice + Thunder absorb | Temporary absorption, no regeneration | Normal | Normal |
| 15 | Ash Phoenix (Boss) | Thunder | Fire absorb (permanent) | AGI, Regeneration, Fire attacks | Normal | Immune |

- **Stage 11:** Introduces a stronger focus on Fire damage and Fire resistance.
- **Stage 12:** Heavy flat DEF rewards high-damage individual hits and Poison.
- **Stage 13:** Uses Haste to increase attack frequency. Thunder attacks and Thunder vulnerability
  coexist intentionally.
- **Stage 14:** Temporarily absorbs Ice and Thunder simultaneously. Ice vulnerability applies outside
  the absorption phase. Fire remains effective throughout.
- **Stage 15:** Fire damage heals the boss. AGI interferes with direct attacks, while regeneration
  restores HP. Immune to Stun, but Poison remains effective.
- Poison is effective against all five monsters of this area.

### Stages 16–20 — Storm Mountain

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 16 | Snow Crawler | Fire | Ice resist | Moderate DEF, Slow, Physical and Ice attacks | Resistant | Normal |
| 17 | Lightning Wisp | — | Thunder immune | High AGI, Thunder attacks, low HP | Immune | Immune |
| 18 | Ice Raptor | Fire | Ice resist | Haste, multi-hit Physical and Ice attacks | Normal | Normal |
| 19 | Thunder Beast | Ice | Thunder resist | Haste, Stun, heavy Thunder bursts | Resistant | Normal |
| 20 | Magma Titan (Boss) | Ice | — | Heavy flat DEF, Physical and Fire attacks, periodic Fire burst | Normal | Normal |

- **Stage 16:** Moderate DEF and Poison resistance challenge Poison-focused builds without
  completely shutting them down.
- **Stage 17:** High AGI combined with Thunder, Poison, and Stun immunity. Low HP compensates for its
  defensive properties.
- **Stage 18:** Ice variant of the Thunder Raptor concept: Haste and multi-hit attacks, with Ice
  replacing Thunder.
- **Stage 20:** A volcanic creature emerging onto the frozen mountain. Heavy DEF and powerful Fire
  attacks contrast with the fast enemies before it. Fire resistance may be reconsidered when
  selecting the final creature.

### Stages 21–25 — Summit Temple

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 21 | Ancient Construct | — | Fire, Ice, Thunder immune | Physical attacks, no flat DEF | Normal | Normal |
| 22 | Counterattacking Sentinel | Ice | Fire resist | Physical attacks, Physical Retaliation | Normal | Normal |
| 23 | Unstable Construct | Fire | — | Physical attacks, Shifting Defenses (heavy flat DEF / high AGI) | Normal | Resistant |
| 24 | Purifying Guardian | Thunder | — | Heavy Physical attacks, forced cleanse | Resistant | Normal |
| 25 | Storm Emperor (Boss) | Ice | Thunder immune | Thunder Retaliation, Wind Barrier (AGI), Hurricane (multi-hit Physical) | Resistant | Resistant |

### Stages 26–30 — Floating Temple

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 26 | Shattered Guardian | Thunder | Ice resist | Thorns, heavy Physical attack | Normal | Resistant |
| 27 | Astral Mimic | Shifting | Shifting | Alternating elemental forms, Physical attacks | Normal | Normal |
| 28 | Void Parasite | Fire | Ice resist | Poison, Slow, regeneration | Immune | Normal |
| 29 | Living Constellation | Ice | Fire resist, Thunder absorb | Haste, multi-hit Thunder attack | Normal | Normal |
| 30 | Eclipse Guardian (Boss) | — | Fire, Ice resist | Curse, Haste, heavy Thunder strike | Normal | Normal |

- **Stage 27:** Astral Mimic cycles through three forms:
  - Fire: Fire absorb, Ice weak, Thunder resist.
  - Ice: Ice absorb, Thunder weak, Fire resist.
  - Thunder: Thunder absorb, Fire weak, Ice resist.
- **Stage 30:** Introduces Curse and rewards defensive builds. Consider relatively low HP during
  balancing.

### Stages 31–35 — Moon's Surface

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 31 | Lunar Burrower | Fire | — | Temporary Physical immunity, Stun, Physical attack | Normal | Normal |
| 32 | Crystal Scorpion | Ice | Thunder resist | Thorns, Poison, Thunder attack | Immune | Normal |
| 33 | Meteor Beast | Ice | Fire resist | Heavy flat DEF, Retaliation, Fire burst | Normal | Resistant |
| 34 | Lunar Phantom | — | Fire resist | Curse, AGI, Ice attack | Immune | Normal |
| 35 | Lunar Leviathan (Boss) | Thunder | Ice resist | Forced cleanse, regeneration, heavy multi-hit Physical attack | Resistant | Resistant |

### Stages 36–40 — Moon's Interior

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 36 | Lunar Parasite | Fire | Ice absorb | Poison, Haste, regeneration | Immune | Normal |
| 37 | Living Crystal | Thunder | Fire, Ice resist | Heavy flat DEF, Thorns, Thunder attack | Normal | Immune |
| 38 | Abyssal Maw | — | — | Curse, Slow, heavy Physical attack | Resistant | Normal |
| 39 | Core Guardian | Ice | Thunder absorb | Shifting Defenses (DEF / AGI), Retaliation, Fire attack | Normal | Resistant |
| 40 | Heart of the Moon (Boss) | — | Fire, Ice, Thunder resist | Curse, forced cleanse, multi-hit Physical attack | Resistant | Resistant |

### Stages 41–42 — Superbosses

| Stage | Monster | Weakness | Resistance / Absorb | Attacks / Mechanics | Poison | Stun |
|---|---|---|---|---|---|---|
| 41 | Moon's Shadow (Boss) | — | Physical resist | Curse, AGI, Thunder Retaliation | Immune | Resistant |
| 42 | The Moon (Boss) | — | Fire, Ice, Thunder resist | Forced cleanse, regeneration, devastating multi-hit Physical attack | Resistant | Resistant |

- **Stage 41:** Moon's Shadow combines Curse and Retaliation, punishing both excessive damage output
  and excessive hit frequency.
- **Stage 42:** The Moon challenges sustained damage output and defensive skill timing through
  regeneration, forced cleanse and powerful attacks.

## Skills decided so far

| Monster | Skill | Version |
| --- | --- | --- |
| Sporecap | Spore Cloud | Applies **Poison** (was the old healing-reduction Curse). |
| Stone Tortoise | Stone Shell | **Physical Barrier with full immunity** (was a DEF pool). |
| Ankylosaur | Spiked Tail | Damage plus **Poison** (was Bleed). |
| Ankylosaur | Harden | **Resisting Barrier** (×0.5) against **Fire, Ice, and Thunder** (was a DEF pool). Covering all three elements may prove too strong this early; revisit in balancing. |

The other monsters' skills are not designed yet. Values, durations, and cooldowns are balancing
work.

## Sprites and data

Sprites live in `public/enemies/<area>/`, monster data in `src/monsters/<area>-monsters.ts`, in the
Level 40 2 shape with placeholder numbers. All 42 stages have data; only stages 1–10 have sprites so
far (the data of stages 11–42 already points to `public/enemies/<area-id>/<monster>.webp`):

| Stage | Monster | Sprite | Original Level 40 source |
| ---: | --- | --- | --- |
| 1 | Slime | `forest/slime.webp` | Field, level 1 |
| 2 | Wild Boar | `forest/wild-boar.webp` | Field, level 3 |
| 3 | Moss Boar | `forest/moss-boar.webp` | Forest, level 9 |
| 4 | Sporecap | `forest/sporecap.webp` | Forest, level 7 |
| 5 | Thorn Dryad | `forest/thorn-dryad.webp` | Forest, level 10 (boss) |
| 6 | Cave Bat | `cave/cave-bat.webp` | Cave, level 11 |
| 7 | Stone Tortoise | `cave/stone-tortoise.webp` | Cave, level 12 |
| 8 | Ankylosaur | `cave/ankylosaur.webp` | Wasteland, level 18 |
| 9 | Cave Mantis | `cave/cave-mantis.webp` | Cave, level 14 |
| 10 | Sauropod | `cave/sauropod.webp` | Wasteland, level 19 |

## DEF/AGI weaknesses (first pass)

Derived from the attack patterns in the data: **weak to DEF** for many small hits, **weak to AGI**
for big, slow hits, neither when the main threat bypasses both (Poison).

| Weak to | Stages |
| --- | --- |
| DEF | 1 Slime, 6 Cave Bat, 9 Cave Mantis, 13 Frenzied Hunter, 18 Ice Raptor, 29 Living Constellation, 35 Lunar Leviathan, 40 Heart of the Moon, 42 The Moon |
| AGI | 2, 3, 5, 7, 8, 10, 11, 12, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 26, 27, 30, 31, 32, 33, 34, 36, 37, 38, 39, 41 |
| Both | 25 Storm Emperor (heavy claw and the multi-hit Hurricane) |
| Neither | 4 Sporecap, 28 Void Parasite (Poison-focused) |

## Open

- Stats, material drops, and the final skills.
- Review of the DEF/AGI first pass.
