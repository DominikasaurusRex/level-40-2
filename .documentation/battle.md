# Battle

How a fight works from the player's side: what the player brings, what the timeline shows, when the
player can act, how monsters react, and how it is presented. Supersedes the battle parts of the
original `level40-system-documentation/02-combat.md` and `09-ui-and-presentation.md`.

The rules underneath (statuses, effects, conditions, damage resolution) are in `combat.md`. Weapons
and empowerment are in `weapons.md`.

## Loadout

The player prepares the loadout in Town before a run. There is no way back to Town during a run, so
the loadout holds for the whole run. It has **six slots**:

| Slots | What | Notes |
| --- | --- | --- |
| 3 weapons | From the unlocked arsenal | Each weapon attacks automatically (its **default attack**) and can be empowered. Weapons can be deactivated during combat (see **Weapon activation**). |
| 3 active skills | Bought through the skill board | Used manually (see `progression.md`). |

Passive skill-board nodes are not slots: everything bought on the board applies all the time.
Equipment consists only of weapons; there is no armor or accessory.

A monster has its own, fixed set instead: **one basic attack** (its default attack) and **up to three
skills** (see `monsters.md`).

## Attack timeline

- **Default attacks** (the player's active weapons and the monster's basic attack) are shown on a
  **timeline** of when they will trigger, for both the monster and the player.
- Their timing follows from cooldowns, so it can be predicted. The timeline shows the projection for
  the current state and updates when something changes it: Haste/Slow, Stun, Demon Dance,
  activating or deactivating a weapon, a new monster.
- **Monster skills without a condition** fire as soon as their cooldown is over, so they are
  predictable too and **are shown on the timeline**. The player can see them coming and prepare.
- **Not on the timeline:** monster skills with a condition, Retaliation (shown as a monster status
  instead), and the player's skills (used manually).

## Player actions

Besides the automatic default attacks, the player can act **at any time**:

- **Use an active skill** whenever it is ready (its cooldown is over).
- **Activate or deactivate weapons** (see **Weapon activation**).
- **Click a weapon** to speed up its empowerment charge, and **unleash** one readied weapon when no
  empowerment is active (see `weapons.md`).

The only thing that stops this is **Stun**: while stunned, no attack or skill can be used, not even a
ready one, and the empowerment bar does not charge. Weapons can still be activated and deactivated
during a Stun; it makes no difference until the Stun ends, since no weapon can attack.

A fight still runs without any input.

## Weapon activation

- Each of the three equipped weapons can be activated or deactivated during combat. Only active
  weapons attack.
- Deactivating weapons increases the attack speed of the remaining active weapons (provisional
  values):
  - 3 active: ×1.0 speed
  - 2 active: ×1.25 speed
  - 1 active: ×1.5 speed
- This bonus works together with Haste/Slow and Demon Dance: Demon Dance replaces the Dual Blades'
  base speed, and the fewer-active-weapons bonus and Haste apply on top. Starting Demon Dance
  removes an active Slow; an active Haste stays.
- Deactivation lets the player avoid healing an enemy that absorbs a weapon's element. More enemies
  may use permanent or temporary elemental absorption to encourage active weapon management.
- What deactivation does to the empowerment charge is in `weapons.md`.

## Monster reactions

Monsters do not act manually, but their skills **react** to what happens in the fight. A monster
skill with a **condition** fires the moment its condition holds (see `combat.md`). The conditions
look at the current state of the fight, so a player's action can trigger them right away:

- A **Cleanse** waits for a negative status on the monster, for example the player's Poison, Stun,
  or Slow.
- A **forced cleanse** waits for a positive effect on the player, for example a Barrier or Shield the
  player just cast. This can be baited on purpose.
- A **heal** or **Regeneration** waits until the monster has lost enough HP.

Some monster skills put statuses on the monster that react directly to the player's hits (see
`combat.md`):

- **Retaliation** counterattacks after the monster has received a certain number of hits. It is shown
  among the monster's positive statuses (buffs) with the number of hits left until it fires (for
  example "Retaliation 3"). The skill that applies it can be on the timeline; the counterattack
  itself is not.
- **Thorns** deals a small, flat amount of damage to the player per successful hit. It is also shown
  among the monster's buffs.

## Skill presentation

Using a skill is a highlighted moment, for the player and monsters alike:

1. **The game slows down.**
2. A **banner** shows who used which skill, for example "Player – Fireball".
3. The skill's **animation** plays on its target, for example a fireball hitting the monster.
4. The target's **HP bar** shows the damage: the lost part first turns into a red-ish section, then
   the bar slowly drains down to the new value, so the player can see how much the skill did.

The **end of a fight** (either side dies) gets the same treatment: the game slows down for the final
blow.

- **Default attacks** get **no banner and no slowdown**, but their damage shows on the HP bar with
  the same red drain.
- **Healing** shows on the bar **right away**, without a drain.
- The player **can act during the slowdown** (use ready skills, manage weapons), so they can counter
  a monster's skill while it plays out.
- How strong and how long the slowdown is gets decided during testing.

## Screen layout

`mockup-battle.png` is a rough mockup put together from other games. Settled from it:

- The battle screen is **landscape**. A portrait layout is not being considered for now.
- The **monster** is the focal point in the middle, with its statuses next to it.
- The **monster has an HP bar** (it needs one for the red damage drain, and the player has to read it
  during a run).
- The **timeline** runs **vertically** along the side, the player's attacks in one column and the
  monster's in the other.
- The **player's HP bar** sits above the loadout, positive statuses on one side and negative ones on
  the other.
- The **loadout** is two rows of three at the bottom: weapons (name, Physical and element damage)
  above, skills below.
- The resource bar sits at the top (see `town.md`).

Not taken from the mockup: the "Exit Combat" and flee buttons (there is no retreat from a run).

## Open

- A combat log.
- How Shield, DEF, and AGI values are shown.
- How the empowerment bars and readied weapons are shown, and how a readied weapon is unleashed.
- How weapon activation is shown and toggled.
- How skill readiness is shown.
- The stage display.
