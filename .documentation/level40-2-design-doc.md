# Level 40-2 — Current Design Decisions

Working design notes, 2026-11-01. This describes the **sequel**, not the original Level 40. Settled rules and explicitly open choices are distinguished below. **Numerical balancing belongs to implementation**: click counts, durations, strengths, costs, drop rates, and similar tuning do not need to be settled during this design discussion.

## Core loop and run rules

1. In **Town**, prepare a weapon loadout, active skills, and permanent upgrades.
2. **Manually start a run** at the first stage not permanently skipped.
3. Fight monsters automatically in stage order. The player can empower weapons and time active skills, but a run can in principle continue with little or no input.
4. Continue until death or completion. **There is no retreat to Town, no pausing, and no closing the game and resuming the same run.** The exact handling of an interrupted run remains an implementation detail; resumable runs are not supported.
5. Death returns the player to Town with collected resources and permanent progress retained. **There is no automatic restart and no reduced reward payout on death.** The intended incentive is to keep pushing forward.
6. Improve the character and equipment, then manually start another run.

## Stages and ending

- **40 main stages**, followed by **two additional superboss stages**.
- Stage **41** is the superboss **Moon’s Shadow**.
- Stage **42** is the superboss **the Moon itself**.
- After the stage-25 boss, an ending cutscene shows **“Fin?”**.
- Only after beating the final superboss does the game show **“Fin!”**.
- Areas, bosses, and the story are described in `level40-2-story-progression.md`, which takes precedence over this overview.

## Combat continuity

- **All player combat state carries between fights**: current HP, Shield, DEF, evasion charges/AGI, statuses, cooldowns, weapon charge, and ongoing empowerment.
- **Every run starts fresh**: full HP, and nothing of the previous run's combat state carries over.
- Winning does not reset or fully heal the player. A weak enemy can provide an opportunity to accumulate Shield; damage from one encounter can cause defeat in the next.
- Statuses persist for their remaining duration. For example, poison continues ticking into the next fight until it expires.
- The status roster is final: Poison, Stun, Haste/Slow, Regeneration, Shield, DEF, AGI, Barrier, Absorb, Vulnerability, and Curse, plus the monster mechanics Retaliation, Thorns, and Shifting Defenses. Details are in `level40-2-balance-progression.md`.

## Combat and weapons

- The player starts with **Sword & Shield**. Other weapon families unlock during play.
- Unlocking a weapon adds it to the available arsenal. Only weapons equipped in the run loadout attack automatically.
- **Equipped weapons can be deactivated and reactivated during combat.** Only active weapons attack. Deactivating a weapon lets the player stop it from healing an enemy that absorbs its element, and speeds up the remaining active weapons (see **battle.md**). More enemies may use permanent or temporary elemental absorption to encourage active weapon management.
- There are four weapon families: **Dual Blades, Sword & Shield, Hammer, and Staff**. Their cadence,
  roles, and empowerment mechanics are defined in **weapons-and-empowerment.md**.
- Weapon families can have multiple individual weapons with different damage values and elements.
- The Smithy offers **a few weapons per family** to build. A built weapon is then **upgraded** at the Smithy; there are no separate stronger versions that replace it. Unique weapons count by their name.
- Weapons have **grades 1–10**. At the same grade, all weapons deal roughly the same damage per second; they differ in family and element, not raw power. Weapons start at different grades (a basic weapon at grade 1, a later one, such as an elemental weapon, at grade 5), and each weapon upgrade raises a weapon by one grade. The Smithy's level caps the reachable grade (see `town.md`).
- Weapons should have distinct roles and matchups. A matchup may temporarily block progression while the player farms toward another weapon, such as Dual Blades. Such progression gates are fair and intended.
- The player selects **three weapon slots per run** in Town, allowing different elements and attack options to be combined.
- **Equipment consists only of weapons**; there is no armor or accessory equipment system.
- The old game's combat numbers are a reference baseline, **not** values to preserve.

## Damage types and target responses

Keep the system light: **Physical damage plus three elements: Fire, Ice, and Thunder**.

| Target response to a damage type | Result |
| --- | --- |
| Absorb / healing | The damage heals the target instead. |
| Immune | No damage. |
| Resisted | Half damage (×0.5). |
| Normal | Normal damage (×1). |
| Vulnerable | Double damage (×2). |

Weapons have elemental options. Enemy attacks can also have elements, and enemies have elemental resistances and other responses from the table above. No additional elements or elemental combination/reaction system is planned. Individual weapon entries belong in separate content documents, rather than the structural design decisions here.

The player's innate responses are **always Normal** (every damage type, Poison, and Stun). Player resistance comes only from temporary effects: active protection skills and empowered states such as Guard stance.

## Active play during runs

Active play has three parts: choosing which weapons are active, speeding up weapon empowerment through clicks, and timing a few active skills. Combat still proceeds automatically without input.

The full loadout, the attack timeline, when the player can act, and how monsters react are in
**battle.md**.

### Readying and empowering weapons

- Every weapon has its own **empowerment bar**. **Active weapons charge it passively**; clicking a
  weapon speeds up its charge. A weapon keeps its charge when the player clicks another weapon.
- **Deactivated weapons slowly lose charge**, down to zero. Deactivating the empowered weapon
  immediately ends its empowerment.
- A weapon with a full bar is **readied**. **All three weapons can be readied at the same time.**
- A readied weapon does not empower on its own: the **player unleashes** it. How unleashing works in
  the UI is not decided yet.
- Only **one empowerment can be active at a time**. A readied weapon can be unleashed only when no
  other empowerment is active; it cannot end or replace an active one.
- **During an empowerment, the other weapons can still be charged and readied.** Only the empowered
  weapon's own bar does not charge.
- This lets the player prepare the next empowerment while the current one runs, and choose which
  readied weapon to use for the situation.
- Empowerment can be a temporary state or a special technique. The four family mechanics are
  defined in **weapons-and-empowerment.md**. Click counts, strengths, and durations will be tuned
  during implementation.

### Timed active skills

- Active skills are **bought through the skill board**.
- The player selects **three active skills per run**. Together with three weapon slots, pre-run preparation fills **six loadout slots**. Three is enough because the weapons' empowered states already act as additional skills. Testing starts with three; if it proves too tight, a fourth slot (for example as a late progression unlock) can be considered.
- Skills should offer a broader range of distinct effects to cover support roles without consumables. Examples include **Shield, Barrier, healing, elemental resistances and stunning**; the final skill roster remains open.
- A single active skill **may combine several effects or cover several damage types**, for example an elemental Barrier that halves all Fire, Ice, and Thunder damage. This keeps three skill slots flexible enough to cover support roles.
- Active skills **may overlap with empowerments**, for example Poison, Curse, Stun, or a big
  elemental hit like a Staff spell. The player can never equip every weapon at once, and especially
  not every Staff, so a skill can bring an effect the current loadout's weapons do not have.
- Weapon empowerments do not cover healing, Shield, DEF, AGI, Vulnerability, or Haste/Slow; those
  come from active skills. (Demon Dance only removes an active Slow when it starts; it never grants
  Haste.)
- Well-timed skills should be capable of **swinging a fight**.
- Exact effects, costs, and cooldowns will be worked out during implementation.

## Permanent progression and skill board

- **There are no level-ups during runs.** Permanent growth happens through the skill board and other between-run upgrades.
- Monsters award **XP**, retained after death. The player **spends XP at the Barracks to buy permanent skill points**. There is **no automatic conversion**.
- Skill points are never lost through death. Equipment and unlocked skills persist as well.
- The branching skill board is broadly reminiscent of *Final Fantasy X* or *Path of Exile*, but simpler overall: **buying nodes opens further nodes**.
- Nodes include actual skills, weapon improvements, HP, and other character upgrades. The board takes over the growth previously provided by level-ups.
- Bosses and monster challenges may award skill points directly.
- **Respeccing is available between runs**, including before each new run, without a restrictive limit. It costs a modest amount of **Gold, scaling with the player's total skill points**. This should remain a useful recurring Gold sink without becoming painful or discouraging experimentation.
- Skill-board branches, prerequisites, and individual nodes will be designed later in their own collection of Markdown files.
- Barracks upgrades unlock additional portions of the board.

## Monster achievements and stage skipping

- **Stages 1–25** (up to and including the Summit Temple) have four achievements (quests) per monster. Stages **26–42** have no quests and remain unskippable, preserving an endgame to fight through.
- Achievements grant specific permanent rewards, such as skill points, equipment/skill unlocks, or other permanent improvements.
- Illustrative Slime challenges: repeated kills, a very fast kill, or a kill without active input. Specific challenges and rewards are not final.
- **Tracking begins only after the Quest board and relevant achievement options unlock.** Previous kills and feats do not count retroactively. A locked facility tracks nothing.
- Completing all achievements for a stage permanently skips it **only once every earlier stage is also skipped**. Skipping progresses sequentially.
- Skipped monsters are gone: they cannot be revisited or farmed manually.
- New runs begin at the first non-skipped stage and advance sequentially. There is **no manual farming-target selection**.

## Resources and rewards

The economy has **two general currencies and four materials**:

| Resource | Kind | Intended role |
| --- | --- | --- |
| XP | Currency | Spent at the Barracks for permanent skill points |
| Gold | Currency | Equipment purchases/upgrades and Town facilities/upgrades |
| Wood | Material | Mostly construction and building materials |
| Silk | Material | Anything soft (cloth, padding, furnishings, and similar) |
| Metal | Material | Mostly construction and building materials |
| Crystal | Material | Mostly magical things |

Crystal replaced the earlier Leather candidate as the more thematic choice. The resource bar at the top of the Town and battle screens shows all six, in the order above.

- Different monsters drop different materials.
- **Stronger monsters should provide better farming rewards**; older monsters do not need to remain competitive farming targets.
- Runs provide useful resources as they progress, without manually targeting monsters.
- Equipment purchases, equipment upgrades, and Town facilities/upgrades cost **Gold and materials**. These are purchases paid with multiple currencies; **there is no separate crafting system**.
- The Bar unlocks **Gold ↔ XP exchange**, allowing resources to be redirected toward current needs.
- Drop rates, purchase costs, and exchange rates are implementation tuning.

## Town

Town is the between-run preparation hub. Its facilities **gate access to gameplay options**; upgrading them unlocks better or additional options.

The detailed repair and upgrade structure is defined in `town.md`. That document takes precedence
over this overview for facility progression.

- The player starts with the **Inn and Gate already repaired**. 
The **Monument** is not a visitable place; it appears only in the Inn's repair modal once every facility is fully upgraded.
- Other facilities are **bought with Gold and materials**, and upgrades also cost Gold and materials.
- Intended introduction order: **Barracks/Smithy → Library → Quest board → Bar**, with the Monument's upgrade as the final restoration goal. Whether Barracks or Smithy comes first is undecided.
- This is not necessarily a rigid purchase order: players can potentially buy facilities in another order. At least the Barracks and Smithy receive a tutorial introduction; the exact sequence remains open.

| Facility | Options provided |
| --- | --- |
| Barracks | Spend XP to buy skill points, access the skill board, and select active skills; upgrades unlock further board sections. |
| Shop / Smithy | Buy weapons and weapon upgrades, and select the weapon loadout; expanded selections unlock additional weapons. |
| Library | View the monster manual, including information useful for elemental matchups. |
| Quest board | Unlock monster-achievement options and begin tracking them; no retroactive credit. |
| Bar | Exchange Gold for XP and XP for Gold. |
| Gate | Start a new run; wall upgrades protect unspent XP and Gold from the raid at run start. |
| Inn | Open the Town repair modal to repair and upgrade every Town place; present from the start and has no upgrades. |
| Monument | Not visitable (no building, NPC, or chat). A repair-modal entry hidden until the Town is fully restored; four upgrades grant up to +100% player damage as the late-game sink. |

- Select the three-weapon loadout and three active skills in Town before a run.
- **Consumables are excluded.** Support effects belong in the expanded active-skill selection.
- Facility costs, upgrade tiers, selections, and exchange rates will be worked out during implementation.

- Every facility has an npc to talk to
- These npcs are mostly there for gameplay tips and some light banter

## Scope and follow-up documents

The core structural decisions are settled, including **three active-skill slots**.

Detailed skill-board branches and prerequisites will have their own collection of Markdown files. Stage-skipping details, including the individual achievements and rewards, will have their own Markdown document. Individual weapons, skills, and empowerments belong in separate content documents; statuses are in `level40-2-balance-progression.md` and monsters, including the superbosses, in `enemies-status.md`. These are follow-up design work, not unresolved prerequisites for this overview.

Existing working proposals above are retained as context until their dedicated documents define the details. Facility repair and upgrade structure is defined in `town.md`; exact costs and unlock timing remain implementation-balancing work.

Numerical balance is deliberately deferred to implementation, rather than treated as an outstanding prerequisite for starting work.

## Reference to the original game

The original Level 40 provides the starting vocabulary for balancing: HP, Power, weapon damage/hits/cooldowns, skills and statuses, enemy stats, XP, combat timing, and pacing. **Its old numerical curves, level-up schedule, and balance requirements are not binding on Level 40-2.**
