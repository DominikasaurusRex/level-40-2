# Level 40 2 — Design

The design of **Level 40 2**, the sequel to Level 40. It describes the target game, not the original
(that one is in `level40-system-documentation/`).

**Every fact lives in exactly one document.** Other documents link to it instead of repeating it.
When something changes, change it in its owning document only.

| Document | Owns |
| --- | --- |
| `README.md` | This index, the run loop, terminology, general rules |
| `story-and-areas.md` | Premise, stages and endings, areas, elemental planning, story beats |
| `combat.md` | Combat continuity, damage types and responses, statuses, skill effects, cleansing, monster conditions, monster mechanics, damage resolution |
| `battle.md` | A fight from the player's side: loadout, timeline, player actions, weapon activation, monster reactions, presentation, screen layout |
| `weapons.md` | Weapon families, damage structure, grades, empowerment (charge, ready, unleash) |
| `progression.md` | XP and skill points, active skills, the skill board, quests and stage skipping, the endgame target |
| `monsters.md` | Monster definition rules and the roster for stages 1–42 |
| `town.md` | Town facilities, repairs and upgrades, the Gate raid, resources and rewards |
| `town-ui.md` | The book look and the layout of every Town modal |

Not design documents:

- `cleaning.md`: plan for removing or reworking the original code.
- `credits.md`: working credits and asset attribution.
- `level40-system-documentation/`: the original Level 40, kept as the baseline.

## General rules

- Settled decisions and open questions are kept apart. Do not fill open questions with invented
  content.
- **Numerical balancing belongs to implementation**: click counts, durations, strengths, costs, drop
  rates, and similar tuning are not settled in these documents. Numbers given here are examples or
  initial tuning values unless stated otherwise.
- The original Level 40 provides the starting vocabulary for balancing: HP, Power, weapon
  damage/hits/cooldowns, skills and statuses, enemy stats, XP, combat timing, and pacing. **Its old
  numerical curves, level-up schedule, and balance requirements are not binding.**

## Terminology

- **Stage**, **zone**, and **level** mean the same thing: one of the 42 fights (stage 1 = Slime).
  The player has no levels, so "level" never refers to the player.
- **Area**: a group of stages (Forest, Cave, ...), see `story-and-areas.md`.
- **Default attack**: a weapon's automatic attack, or a monster's basic attack.
- **Active / deactivated weapon**: an equipped weapon that is turned on (attacks) or off.
- **Readied / unleashed**: a weapon with a full empowerment bar is readied; using its empowerment is
  unleashing it.

## Run loop

1. In **Town**, prepare a weapon loadout, active skills, and permanent upgrades.
2. **Manually start a run** at the first stage not permanently skipped.
3. Fight monsters automatically in stage order. The player can manage weapons and time active
   skills, but a run can in principle continue with little or no input.
4. Continue until death or completion. **There is no retreat to Town, no pausing, and no closing the
   game and resuming the same run.** The exact handling of an interrupted run remains an
   implementation detail; resumable runs are not supported.
5. Death returns the player to Town with collected resources and permanent progress retained.
   **There is no automatic restart and no reduced reward payout on death.** The intended incentive
   is to keep pushing forward.
6. Improve the character and equipment, then manually start another run.

Combat state carries between the fights of a run (see `combat.md`). Starting a run triggers the
Town raid (see `town.md`).

## Future design work

These are follow-up content, not open prerequisites:

- Skill-board branches, prerequisites, and individual nodes.
- The individual quests and their rewards.
- The individual weapons, active skills, and Staff spells.
- Monster stats, skills, and material drops.
