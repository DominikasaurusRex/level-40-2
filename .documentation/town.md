# Town

The Town between runs: its facilities, how they are repaired and upgraded, the Gate raid, and the
resources that pay for everything. How each Town modal looks is in `town-ui.md`.

## Town

Town is the between-run preparation hub. Its facilities **gate access to gameplay options**;
upgrading them unlocks better or additional options.

- The player selects the three-weapon loadout and three active skills in Town before a run.
- **Consumables are excluded.** Support effects belong to active skills.
- Every facility has an NPC to talk to, mostly for gameplay tips and some light banter.
- The optional original Level 40 save import happens at New Game, not at a Town facility.

## Resources and rewards

The economy has **two currencies and four materials**. The resource bar at the top of the Town and
battle screens shows all six, in this order:

| Resource | Kind | Role |
| --- | --- | --- |
| XP | Currency | Spent at the Barracks for permanent skill points |
| Gold | Currency | Weapon purchases and upgrades, Town repairs and upgrades, respeccing |
| Wood | Material | Mostly construction and building materials |
| Silk | Material | Anything soft (cloth, padding, furnishings, and similar) |
| Metal | Material | Mostly construction and building materials |
| Crystal | Material | Mostly magical things |

- Different monsters drop different materials (see `monsters.md` for how rewards are defined).
- **Stronger monsters provide better farming rewards**; older monsters do not need to remain
  competitive farming targets.
- Runs provide useful resources as they progress, without manually targeting monsters.
- Weapon purchases, weapon upgrades, and Town repairs and upgrades cost **Gold and materials**. There
  is **no separate crafting system**.
- Drop rates, costs, and exchange rates are balancing values.

## Facilities

| Facility | Start | Provides | Progression |
| --- | --- | --- | --- |
| Inn | Repaired | Opens the Town repair modal | No upgrades |
| Gate | Repaired | Starts a run; walls protect unspent XP and Gold from the raid | Six wall upgrades |
| Barracks | Broken | Buy skill points with XP, the skill board, active-skill selection | Repair, then roughly five upgrades tied to skill-board walls |
| Smithy | Broken | Build and upgrade weapons, weapon-loadout selection | Repair, then roughly five upgrades raising the maximum weapon grade |
| Library | Broken | The monster manual | Repair, then one upgrade |
| Quest Board | Broken | Monster quests and their tracking | Repaired once; no upgrades |
| Bar | Broken | Gold ↔ XP exchange | Repair at 20% efficiency, then three upgrades: 40%, 60%, 80% |
| Monument | Hidden | +100% player damage at full strength | Four upgrades; appears once the Town is fully restored |

- Repairing and upgrading facilities costs **Gold and materials**. A repair unlocks a facility's main
  function; later upgrades improve it.
- Facilities become available across the journey rather than all at once. The Smithy and Barracks
  are recurring progression tracks; the Monument is saved for last.
- Intended introduction order: **Barracks/Smithy → Library → Quest Board → Bar**, with the Monument
  as the final restoration goal. This is not a rigid purchase order. At least the Barracks and Smithy
  get a tutorial introduction.
- The Smithy and Barracks upgrade counts are structural targets, not a commitment to exactly five.
  Their final counts should match the weapon grades, skill-board walls, and journey pacing.

## Inn

The Inn starts repaired and is the Town's rebuilding hub. Its action opens the Town repair modal,
where every Town place is repaired and upgraded. The Inn itself has no upgrades.

## Gate and Town raids

The Gate starts repaired and is the Town's most important upgrade track. It can be upgraded six times
as the surrounding wall is restored.

When the player starts a run, monsters raid the Town. The loss is applied when the player confirms
the run:

- Only the player's currently unspent **XP and Gold** are affected.
- Materials, permanent progress, bought skill points, weapons, and facility progress are safe.
- Resources collected during a run return to Town in full on death or completion. They are at risk
  only when the next run begins, giving the player a chance to spend them first.
- The final Gate upgrade protects 90% of unspent XP and Gold. The remaining 10% is always lost.

The seven states and the final 90% are settled; the intermediate percentages are tuning values.

| Gate state | XP and Gold retained when starting a run |
| --- | ---: |
| Repaired Gate | 0% |
| Wall upgrade 1 | 15% |
| Wall upgrade 2 | 30% |
| Wall upgrade 3 | 45% |
| Wall upgrade 4 | 60% |
| Wall upgrade 5 | 75% |
| Wall upgrade 6 | 90% |

The Gate's embark confirmation warns about the raid before the run begins. It shows the **exact XP
amount lost** and the **exact Gold amount lost** for the current Gate level and resources; a
percentage alone is not enough. It has separate **Embark** and **Cancel** actions, and the loss is
applied only after Embark.

## Barracks

Repairing the Barracks unlocks spending XP on skill points and the first skill-board section. The
Barracks action opens the skill board directly.

The Barracks is upgraded roughly five times. Each upgrade is one of the two conditions for opening a
skill-board wall (see `progression.md`).

## Smithy

Repairing the Smithy unlocks building and upgrading weapons. Weapons have grades 1–10 (see
`weapons.md`).

The Smithy is upgraded roughly five times. Each Smithy level raises the **maximum grade** a weapon
can reach. This does two things at once:

- Existing weapons can be upgraded further.
- New weapons become buildable once the maximum grade reaches their starting grade (a weapon
  starting at grade 5 needs a Smithy that allows grade 5).

| Smithy state | Maximum weapon grade (tuning values) |
| --- | ---: |
| Repaired | 2 |
| Upgrade 1 | 4 |
| Upgrade 2 | 6 |
| Upgrade 3 | 8 |
| Upgrade 4 | 10 |

The final number of Smithy upgrades is coordinated with the weapon roster so every upgrade provides a
meaningful new purchase tier.

## Library

- **Repair** unlocks the monster manual for the monsters the player has reached: name, area and
  stage, boss icon, HP, the responses to Physical, Fire, Ice, and Thunder, the Poison and Stun
  responses, and whether the monster is weak to DEF or AGI. Name and HP alone would not help plan
  weapon loadouts, so the damage-type responses come with the repair.
- **The one upgrade** adds the monster's ATK, SPD, material drops, and skills.
- Skills are shown only once they have been seen. Seen skills are recorded from the start of the
  game, even before the Library is repaired or upgraded, so a skill seen earlier shows as soon as the
  upgrade is bought. Defeating a monster records all of its skills as seen.

## Quest Board

The Quest Board is repaired once and has no upgrades. The repair unlocks the monster quests and
starts tracking them; earlier kills and feats do not count. The quest rules are in `progression.md`.

## Bar

Repairing the Bar unlocks exchange in both directions between Gold and XP. The exchange always loses
value, so conversion loops cannot create resources.

| Bar state | Conversion efficiency |
| --- | ---: |
| Repaired Bar | 20% |
| Upgrade 1 | 40% |
| Upgrade 2 | 60% |
| Upgrade 3 | 80% |

At 20% efficiency, exchanging 100 of either currency gives 20 of the other. Allowed transaction
sizes are an implementation detail.

## Monument

The Monument is not a place the player visits: no building on the Town map, no NPC, and no chat. It
is only an entry in the Town repair modal, hidden until every facility is fully repaired and
upgraded. It is the final restoration goal and the late-game sink for Gold and materials.

- **Four upgrades**, reaching **+100% player damage** at full strength. Even steps (+25% each) are
  the simple default; the split is a tuning value.
- The bonus is a multiplier on final damage, separate from Power and skill-board nodes.
- Stage 42 requires the full Monument (see `progression.md`).

## Open

- Whether the Barracks or the Smithy comes first, and the exact introduction sequence.
- Exact costs, upgrade counts, and unlock timing (balancing).
