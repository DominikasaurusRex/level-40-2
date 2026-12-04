# Combat

The combat rules shared by the player and monsters: combat continuity, damage types and responses,
statuses, skill effects, cleansing, monster conditions and mechanics, and damage resolution.
Supersedes the rules parts of the original `level40-system-documentation/02-combat.md`.

How a fight looks and plays from the player's side is in `battle.md`. Weapons are in `weapons.md`.

## Combat continuity

- **All player combat state carries between the fights of a run**: current HP, Shield, DEF, AGI
  charges, statuses, cooldowns, weapon charge, and ongoing empowerment.
- **Every run starts fresh**: full HP, and nothing of the previous run's combat state carries over.
- Winning does not reset or fully heal the player. A weak enemy can provide an opportunity to
  accumulate Shield; damage from one encounter can cause defeat in the next.
- Statuses persist for their remaining duration. For example, Poison continues ticking into the
  next fight until it expires.

## Damage types and responses

Keep the system light: **Physical damage plus three elements: Fire, Ice, and Thunder**. No further
elements and no elemental combination or reaction system.

| Response to a damage type | Result |
| --- | --- |
| Absorb | The damage heals the target instead. |
| Immune | No damage (×0). |
| Resisted | Half damage (×0.5). |
| Normal | Normal damage (×1). |
| Vulnerable | Double damage (×2). |

- The **player's innate responses are always Normal** (every damage type, Poison, and Stun), and no
  skill-board node changes them. The player changes responses only through temporary effects such
  as Barrier, Absorb, or Guard stance.
- Monsters' **innate damage-type responses are permanently active**. Temporary damage responses
  (Barrier, Absorb, and Vulnerability) **override**, rather than multiply with, the innate response
  for that damage type while active, including innate immunity or absorption (Fire Vulnerability
  makes a Fire-immune monster take double Fire damage). After expiry, the innate response applies
  again.
- When temporary damage responses meet on the **same damage type**, **whatever was cast last
  counts**, regardless of strength or whether it is positive or negative. The new response replaces
  the old one for that damage type; when it expires, the innate response applies again.
  - Example: a monster casts Physical immunity, the player applies Physical Vulnerability, and the
    monster is vulnerable. If the monster then casts Physical immunity again, it is immune.
  - The player can weaken their own protection by accident (for example, a weaker resistance cast
    over an active immunity). That is intended.

### Status responses

Only **Poison** and **Stun** have status responses. Curse and the self-applied statuses have none,
and nothing resists Haste or Slow.

| Response | Result |
| --- | --- |
| Vulnerable | The status applies with increased duration or effectiveness. |
| Normal | The status applies at full strength and duration. |
| Resistant | The status applies with reduced duration or effectiveness. |
| Immune | The status does not apply. |

A resistant target is not immune: a sufficiently valuable technique still produces a reduced effect.
For Stun, resistance reduces the duration. The exact reduction and increase are balancing values.

## Statuses

The status roster is **final**. Monsters additionally use the patterns under **Monster mechanics**.

- **Poison:** damage over time. Bypasses AGI, DEF, and Shield. Reapplying Poison merges it with the
  active one: the higher **damage per tick** is kept and the durations **add up**. Example: a
  2-damage, 10-second Poison combined with a 15-damage, 5-second Poison becomes a 15-damage,
  15-second Poison. The merged Poison ticks at the stronger Poison's tick interval. Replaces Bleed.
- **Stun:** while stunned, a combatant cannot use **any** attack or skill, not even one that is
  already ready. For the player this includes manually used active skills, and the empowerment bar
  does not charge. The player **can still activate and deactivate weapons** while stunned; it makes
  no difference until the Stun ends, since no weapon can attack. **Cooldowns are independent of
  everything, Stun included**: they keep running, and whatever becomes ready during the Stun waits
  until it ends.
- **Haste / Slow** (working names): speed up or slow down a combatant's **default attacks** for a
  duration. Haste is a positive status (usually cast on yourself), Slow a negative one (usually cast
  on the opponent). **Skills are never affected.** This is the one exception to "cooldowns are
  independent of everything".
  - The speed change is a **multiplier** on how fast the attack timer fills (for example ×1.5 for
    Haste, ×0.5 for Slow), so fast and slow weapons gain or lose the same proportion. It also
    applies to a timer that is already running.
  - Haste and Slow are **one speed status**: whatever was applied **most recently wins** and
    replaces the other.
  - They do **not** change how fast the empowerment bar charges.
  - They combine with the player's other speed modifiers: the fewer-active-weapons bonus
    (`battle.md`) and Demon Dance (`weapons.md`). **Starting Demon Dance removes an active Slow**
    from the player; an active Haste stays.
- **Regeneration:** restores HP over time, capped at maximum HP.
- **Shield:** a pool of temporary HP. It absorbs damage point-for-point before HP is lost and is used
  up as it does. It stacks and does not expire, so it can be built up against weak enemies and
  carried into later fights. Not to be confused with Barrier. (In the original Level 40, this pool
  was the DEF stat displayed as "Shield".)
- **DEF:** flat damage reduction **per hit** for a fixed duration; particularly effective against
  many small hits. It is not an accumulating pool; that role belongs to Shield.
- **AGI:** evasion charges; each charge avoids one entire hit, especially useful against large single
  hits. Charges **stack**. AGI stops **only hits**. It never prevents Poison ticks, Curse reflection,
  or other statuses and effects, even ones from the same skill as a dodged hit.
- **Barrier:** temporary resistance (×0.5) or immunity (×0) to one or more damage types, for example
  all three elements at once. Replaces Invincible.
- **Absorb:** temporarily converts one or more damage types into healing.
- **Vulnerability:** temporarily makes the **target** vulnerable (×2) to one or more damage types. It
  is a negative status, so a cleanse on self removes it. Both the player and monsters can apply it.
- **Curse (delayed damage reflection):** lasts for a duration (for example 5 seconds) and records
  the actual damage the cursed character deals during that time, keeping each damage type and its
  amount separate. "Actual" means what got through **after damage responses, DEF, and Shield**;
  damage from **Poison** the cursed character applied counts too. On expiry, the recorded damage is
  reflected back onto that character. Reflected damage interacts normally with Shield, DEF, Barrier,
  Absorb, and damage-type responses, but **AGI cannot avoid it**. The effect can remain dangerous
  even after the enemy that applied it dies. Because damage types stay separate, a player can
  deliberately deal Fire damage while cursed and activate a Fire Barrier or Fire Absorb before
  expiry. Replaces the old healing-reduction Curse.
- **Thorns:** for a duration, deals a small, flat amount of damage to the attacker per successful
  hit taken. The attacker's DEF reduces this damage and can negate it entirely.
- **Retaliation:** a counterattack that fires once the bearer has taken a certain number of hits. It
  **has no duration** (like Shield, it does not expire): it stays until it fires, then ends. The
  counterattack follows normal damage and defensive rules and can carry an element (for example
  Thunder Retaliation). Its status shows the number of hits left until it fires. **Applying it again
  while it is still active has no effect**: the active Retaliation and its hit count stay as they
  are.

Thorns and Retaliation are positive statuses, applied by a skill like any other status, and a forced
cleanse removes them. In principle the player could have them, but no player skill grants them.

**Reapplying** a status **refreshes its duration**, without stacking separate copies, and a
**stronger** application replaces a weaker one. Exceptions: **Shield and AGI stack**, **Poison
merges**, **Retaliation ignores a new application while active**, and temporary damage responses
follow the "last cast counts" rule above.

## Skill effects

A skill (player or monster) is a list of effects. Every effect states its **target** (the caster
itself or the opponent), even when the usual choice is obvious. Each effect needs these values:

| Effect | Values |
| --- | --- |
| Damage | Physical amount, optional element and its amount, hit count |
| Poison | Damage per tick, tick interval, duration |
| Stun | Duration |
| Haste / Slow | Speed multiplier for default attacks, duration |
| Regeneration | HP per tick, duration |
| Heal | Amount (instant) |
| Shield | Amount (stacks, never expires) |
| DEF | Flat reduction per hit, duration |
| AGI | Charges |
| Damage response (Barrier, Absorb, Vulnerability) | Damage types, response (absorb, immune, resisted, or vulnerable), duration |
| Curse | Duration |
| Thorns | Damage per hit taken, duration |
| Retaliation | Hits until it fires, the counterattack (Physical amount, optional element and its amount, hit count) |

**Barrier, Absorb, and Vulnerability are one effect:** a temporary damage response for one or more
damage types. Barrier is the resisted or immune version, Absorb the absorbing one, Vulnerability the
vulnerable one. Usually Barrier and Absorb go on the caster and Vulnerability on the opponent.
Several can be active at once, for different damage types.

## Cleansing

Cleansing is **not an effect**; it is an action that removes statuses, available to the player and
monsters, and like an effect it states its target:

- **Cleanse** (on self): removes negative statuses from the caster (such as Poison, Stun, Curse).
- **Forced cleanse** (on the opponent): removes **every positive effect** from the target,
  **including Shield** (also Regeneration, DEF, AGI, Barrier, Absorb, Haste, Thorns, Retaliation).
  The name is not decided yet.

**Empowered weapon states can never be cleansed**, neither by a forced cleanse nor by a cleanse on
self. This gives the defensive empowered states (such as Guard stance) a reliably useful role.

**Cleansing a Curse triggers its reflection immediately** (any cleanse, however weak). There is no
way to remove a Curse without reflecting; cleansing it is a timing decision.

## Skill timing and conditions

Every skill has an **initial cooldown**: how long it waits at the start of a fight before its first
use. After that, its normal cooldown applies.

Conditions are the **monster AI**. A monster skill with a **condition** does not fire the moment its
cooldown runs out: it stays **ready** and waits until the condition holds, then fires. The player's
active skills have no conditions; the player decides when to use them.

- A **Cleanse** waits until the caster has **any** negative status.
- A **forced cleanse** waits until the target has **any** positive effect. This is deliberately
  exploitable: the player can bait it with a cheap positive effect and then apply the important ones
  after it has fired.
- A **heal** waits until at least **60% of its heal amount** would actually restore HP (a skill
  healing 30 HP waits until at least 18 HP is missing).
- A **Regeneration** waits until the caster's missing HP is at least **30% of its total healing**
  over its full duration.

A skill that does several of these things (for example, heal and cleanse) fires as soon as **any** of
its conditions holds. Every other monster skill has no condition and fires as soon as its cooldown is
over.

## Monster mechanics

Patterns used by the monster roster (`monsters.md`), built from the statuses and effects above:

- **Shifting Defenses:** alternates between heavy flat DEF and high AGI (two skills timed to take
  turns).
- **Forced cleanse:** see **Cleansing**.

## Damage resolution

- Each hit can contain Physical damage and at most one elemental component. Apply the target's
  effective damage-type response to each component **before DEF**.
- If a component is **absorbed**, remove it from the damage entirely and treat its full value as a
  **separate healing event**. DEF never reduces this healing.
- For a hit with both damaging components, divide the available flat DEF equally between Physical
  and Elemental. Any unused reduction on either side **overflows** to the other side. With only one
  damaging component, all DEF applies to it. DEF is applied once per hit, not once per component.
- **Shield comes after DEF.** Whatever damage remains after DEF is absorbed by Shield first; only the
  rest reduces HP. Shield does not affect absorption healing.
- **Poison bypasses AGI, DEF, and Shield.** Curse reflection goes through damage responses, DEF, and
  Shield like any other damage, but AGI cannot avoid it.
- Show damage and healing **separately**; never collapse them into a single net number. Resolve
  damage first, then healing from the same hit, **before checking for death**. Healing cannot exceed
  maximum HP. Reflected Curse damage and its absorption healing are separate events in the same way.
- Hits still on their way when a monster dies are **lost**; they do not carry over to the next
  monster. The original Level 40 impact delay (370 ms plus stagger) is not a settled rule; combat
  timing will be reworked.

**Example:** 100 Physical + 20 Fire against 80 DEF deals 40 damage at normal Fire response, 30
against Fire resistance, and 20 against Fire immunity. Against Fire Absorb, it shows **20 damage**
and **20 healing** separately. For the normal response, DEF first allocates 40 to each component;
Fire uses only 20, so the unused 20 reduces Physical damage further.
