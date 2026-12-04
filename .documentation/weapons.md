# Weapons

The weapon families, the weapon damage structure, grades, and empowerment. Supersedes the original
Dagger, Sword, and Axe lineup (`level40-system-documentation/04-weapons.md`).

Turning weapons on and off in a fight is in `battle.md`. Statuses and damage resolution are in
`combat.md`. Building and upgrading weapons at the Smithy is in `town.md`.

## Arsenal and loadout

- The player starts with **Sword & Shield**. Other weapons unlock during play.
- Unlocking a weapon adds it to the arsenal. Only the **three weapons** equipped in the run loadout
  attack, allowing different elements and attack options to be combined.
- There are four weapon families, so every loadout leaves at least one family behind.
- **Equipment consists only of weapons**; there is no armor or accessory equipment system.
- Weapons should have distinct roles and matchups. A matchup may temporarily block progression while
  the player farms toward another weapon, such as Dual Blades. Such progression gates are fair and
  intended.

## Damage structure

- A weapon has a defined **number of hits** and **damage per hit**.
- Every hit has a **Physical** component, which may be **0**.
- A weapon may additionally have **one** elemental component: **Fire, Ice, or Thunder**. **A single
  weapon cannot combine two different elements.**
- Physical and elemental components belong to the **same hit**, not separate hits (see damage
  resolution in `combat.md`).
- **Normal weapon attacks deal damage only.** Empowered techniques may apply statuses.
- Weapon damage **scales with the player's Power**, so general Power nodes strengthen every equipped
  weapon. **Power** keeps its meaning from the original Level 40 as the player's damage stat. The
  exact formula is balancing.

**Illustrative examples (not balance values):** a sword may hit once for 5 Physical + 10 Fire; Dual
Blades may hit three times for 2 Physical + 4 Thunder **per hit**; a Staff may hit once for 0
Physical + 20 Ice. A weapon dealing 10 Fire + 5 Thunder is not allowed.

## Grades

- Weapons have **grades 1–10**. At the same grade, all weapons deal roughly the same damage per
  second; they differ in family and element, not raw power.
- Weapons start at different grades: a basic weapon at grade 1, a later one (such as an elemental
  weapon) for example at grade 5. A newly built weapon starts at its starting grade.
- Each family has **a few weapons** to build at the Smithy. A built weapon is then **upgraded**, one
  grade at a time; there are no separate stronger versions that replace it. Unique weapons count by
  their name.
- The Smithy's level caps the reachable grade and so decides which weapons can be built (see
  `town.md`).

## Families

| Family | Cadence | Normal hit profile | Empowerment |
| --- | --- | --- | --- |
| Dual Blades | Frequent | Many small hits | Demon Dance |
| Sword & Shield | Medium | Balanced hits | Guard stance |
| Hammer | Rare | One extremely heavy hit | Charged Smash |
| Staff | Medium or rare | Mostly elemental damage | Weapon-specific spell |

The family defines the attack cadence, hit profile, and empowerment mechanic. The individual weapon
defines its Physical and elemental damage and, for Staffs, the exact spell. Unique weapons may make
rare exceptions to the family mechanic, but it should remain recognizable.

### Dual Blades

Replace the old Dagger role. Frequent attacks with multiple small hits: particularly useful against
AGI because each evasion charge avoids only one hit, and weak against flat DEF because DEF applies to
every hit.

**Demon Dance:** for a limited duration, the Dual Blades attack substantially more frequently.

- Demon Dance **replaces the weapon's attack speed** with its own, faster speed. It is not Haste:
  Haste and the fewer-active-weapons bonus (`battle.md`) still multiply on top of it.
- **Starting Demon Dance removes an active Slow**; an active Haste stays. Slow cannot end Demon
  Dance.
- The initial Demon Dance increases attack frequency rather than damage. Later skill-board upgrades
  may add more hits, increase hit damage during Demon Dance, extend its duration, or further improve
  its attack frequency.

### Sword & Shield

The balanced defensive family. Medium attack frequency with medium-sized, balanced hits; no extreme
strength or weakness against hit-count mechanics.

**Guard stance:** a temporary Physical Barrier. The initial version grants Physical resistance.
Later skill-board upgrades may improve it to Physical immunity, add protection against selected
elements, and eventually allow absorption. It uses the Barrier and damage-response system and does
not grant Shield.

### Hammer

Replaces the old slow, heavy Axe role. Rare attacks with a long cooldown and one extremely heavy hit:
effective against flat DEF, weak against AGI because one evasion charge avoids the entire hit.

**Charged Smash:** increased damage and Stun.

- It must not lose its value because of the Hammer's long cooldown: it triggers immediately when
  unleashed, or is otherwise guaranteed to land rather than expiring before the next attack.
- Stun resistance reduces the Stun duration. Stun immunity prevents it completely; Charged Smash does
  not bypass immunity.
- Later skill-board upgrades may increase its damage, increase the Stun duration, or improve its
  effectiveness against Stun-resistant enemies.

### Staff

The element-focused family. Mostly elemental damage with only a small Physical component, which may
be zero on some Staffs. Individual Staffs provide different Fire, Ice, or Thunder options. Cadence
may be medium or rare depending on the final Staff roster.

**Spells:** each individual Staff defines its own empowered spell. Possible spells:

- Applying Poison.
- Applying Curse.
- One extremely powerful Fire, Ice, or Thunder attack.
- **Conversion:** for a duration, **every default attack** of the player (all three weapons,
  including the Staff itself) deals its **entire damage** as the Staff's element: the Physical part
  and any other element are converted too, so each hit is purely that one element. Active skills are
  not converted. Used well, it turns an absorbing or resisting matchup into a weakness; used at the
  wrong moment (for example into a Barrier or temporary absorb of that element), it weakens the
  whole loadout at once.

## Empowerment

Empowerment is not always a timed damage bonus. It is either a temporary **state** (Demon Dance,
Guard stance) or a special **technique** (Charged Smash, a Staff spell).

- Every weapon has its own **empowerment bar**. **Active weapons charge it passively**; clicking a
  weapon speeds up its charge. A weapon keeps its charge when the player clicks another weapon.
- **Deactivated weapons slowly lose charge**, down to zero. Deactivating the empowered weapon
  immediately ends its empowerment.
- A weapon with a full bar is **readied**. **All three weapons can be readied at the same time.**
- A readied weapon does not empower on its own: the **player unleashes** it.
- Only **one empowerment can be active at a time**. A readied weapon can be unleashed only when no
  other empowerment is active; it cannot end or replace an active one.
- **During an empowerment, the other weapons can still be charged and readied.** Only the empowered
  weapon's own bar does not charge. This lets the player prepare the next empowerment and choose
  which readied weapon fits the situation.
- **Empowered states can never be cleansed** (see `combat.md`).
- Empowerments do not provide healing, Shield, DEF, AGI, Vulnerability, or Haste/Slow; those come
  from active skills. (Demon Dance only removes an active Slow when it starts; it never grants
  Haste.)
- Charge rates, decay rates, strengths, and durations are balancing values.

## Upgrade ownership

- **Smithy upgrades** improve individual weapons and their base damage, one grade at a time.
- **Skill-board nodes** improve a family's empowerment and provide damage through general nodes (such
  as **Power +1**) and weapon-specific passive nodes (such as **+2 Physical damage to Hammers**).
- The **Monument** adds a final damage multiplier (see `town.md`).
