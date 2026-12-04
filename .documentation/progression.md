# Progression

The player's permanent growth: XP and skill points, active skills, the skill board, quests and stage
skipping, and the endgame target. Supersedes the original level-ups and skill tree
(`level40-system-documentation/03-progression.md` and `05-skills.md`).

Facility unlocks are in `town.md`; weapon grades are in `weapons.md`.

## Permanent growth

- **There are no level-ups.** Permanent growth comes from the skill board, weapons, and other Town
  upgrades.
- Monsters award **XP**, kept after death. The player **spends XP at the Barracks to buy permanent
  skill points**. There is **no automatic conversion**.
- Skill points buy nodes on the skill board. Skill points, equipment, and unlocked skills are never
  lost through death.
- Bosses and quests may award skill points directly.
- **Respeccing is available between runs**, including before each new run, without a restrictive
  limit. It costs a modest amount of **Gold, scaling with the player's total skill points**: a useful
  recurring Gold sink that should not discourage experimentation.

## Active skills

- Active skills are **bought through the skill board**.
- The player selects **three active skills per run**, in Town. Three is enough because the weapons'
  empowerments already act as additional skills. Testing starts with three; if it proves too tight,
  a fourth slot (for example as a late progression unlock) can be considered.
- A skill is a list of effects and may also cleanse (see `combat.md`). A single skill **may combine
  several effects or cover several damage types**, for example an elemental Barrier that halves all
  Fire, Ice, and Thunder damage.
- Skills cover support roles **without consumables**. Examples: Shield, Barrier, healing, elemental
  resistances, and stunning.
- Active skills **may overlap with empowerments** (for example Poison, Curse, Stun, or a big
  elemental hit like a Staff spell). The player can never equip every weapon at once, so a skill can
  bring an effect the current loadout's weapons do not have.
- Healing, Shield, DEF, AGI, Vulnerability, and Haste/Slow come only from active skills.
- Well-timed skills should be capable of **swinging a fight**.
- Effects, costs, and cooldowns are worked out during implementation.

## Skill board

The board is broadly reminiscent of *Final Fantasy X* or *Path of Exile*, but simpler: **buying
nodes opens further connected nodes**. It is a connected network, not a list of linear skill trees.
Nodes grant active skills, weapon improvements, HP, and other character upgrades; the board takes
over the growth previously provided by level-ups.

The Barracks action opens the board directly. It does not use the book look (see `town-ui.md`).

### Rings

- The board starts at a single central node: **Power +1**.
- The first connected nodes form a ring around the center. Further rings expand outward, providing
  additional paths and choices.

### Walls

- At a certain distance from the center, a clearly visible **wall** blocks access to further parts
  of the board. Further walls may divide later outward expansions.
- Nodes and icons beyond a wall remain visible but greyed out, signalling future possibilities
  without allowing purchases.
- A wall opens only when **both** are met:
  1. The corresponding **Barracks upgrade** has been bought.
  2. A minimum number of skill points is **currently invested within the section enclosed by that
     wall**, even after respeccing. Points spent in the past but refunded do not count. This
     discourages rushing down one narrow path and encourages some breadth.
- Rings describe outward character progression; walls describe facility-gated access.

### Regions

- The board is divided into a few broad thematic regions. Regions may lean toward different
  playstyles, mechanics, or weapon-related bonuses, but are never exclusive to one category.
- Going in any direction must not mean committing entirely to a single playstyle (for example, only
  magical or elemental skills). Mixed builds should be practical.

### Node ideas (preliminary)

Categories and illustrative ideas, not a node list:

- **General passive nodes** (such as **Power +1**, HP increases) and **weapon-specific passive
  nodes** (such as **+2 Physical damage to Hammers**). Neither category is inherently better.
- Early: general Power/HP increases, weapon-specific damage, active healing, Regeneration, or DEF
  skills.
- Middle: elemental bonuses, further weapon specialization, active AGI, Stun, Poison, and elemental
  resistance via Barrier.
- Late: stronger specialized bonuses, elemental immunity, Curse, and Absorb skills. **Absorb belongs
  far out on the board**, not among the initial active skills.
- Empowerment upgrades per family (see `weapons.md`). General extra-hit upgrades remain a possible
  rare, high-end concept.
- These ideas stay mixed across regions rather than segregated into exclusive branches.

Do not lock down a complete node roster before the weapon roster, empowerments, and active skills
are defined. The board structure can be established without inventing individual nodes.

## Quests and stage skipping

- **Stages 1–25** (up to and including the Summit Temple) have **four quests per monster**. Stages
  **26–42** have no quests and can never be skipped, preserving an endgame to fight through.
- Quests grant permanent rewards, such as skill points, equipment or skill unlocks, Gold, or other
  permanent improvements. Illustrative Slime quests: repeated kills, a very fast kill, or a kill
  without active input.
- **Tracking begins only after the Quest Board is repaired.** Earlier kills and feats do not count.
- Completing all quests of a stage permanently skips it **only once every earlier stage is also
  skipped**. Skipping progresses sequentially.
- Skipped monsters are gone: they cannot be revisited or farmed.
- Runs begin at the first non-skipped stage. There is **no manual farming-target selection**.

## Endgame target

- **Stage 42** is balanced around a **nearly complete skill board** (more than 90% of nodes as the
  current rough target) **and the fully upgraded Monument** (see `town.md`). A complete board and
  fully upgraded Barracks without the Monument's bonus should not be enough.
- Completing stage 40 should not require an almost-complete board; stage 41 is further superboss
  progression toward the final challenge.
- The board therefore lets players eventually obtain almost everything rather than enforcing
  permanently exclusive specializations. Build choices still matter through weapon loadouts,
  equipped active skills, and encounter strategy.

## Later work

Progression pacing and balance goals, once the content exists:

- Skill point acquisition and XP spending pace.
- The relationship between board depth, Barracks upgrades, and run progress.
- How quickly players gain access to different build options.
- Respec cost scaling.
- Relative value of node categories, avoiding dead ends or mandatory universal paths.
- Whether mixed builds remain viable and specialization offers worthwhile tradeoffs.

## Open

- How many rings and walls, and where the walls sit.
- The regions' themes and how they overlap.
- How nodes connect across neighbouring regions and rings.
- How weapon and status designs translate into specific nodes.
- The invested-point threshold of each wall.
- Which nodes, if any, have multiple ranks or special purchase conditions.
- Whether active skills have their own upgrade nodes (improved effect or cooldown).
- The individual quests and rewards.
