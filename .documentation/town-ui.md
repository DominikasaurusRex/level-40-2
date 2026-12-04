# Town UI

How the Town modals look: the shared book look and the layout of each modal. What the facilities
unlock and cost is in `town.md`.

## Book look

A Town modal is drawn as an open **paper book**. It can have two sets of **bookmarks** (tabs):

- **Top bookmarks** along the top edge choose the broad group.
- **Left bookmarks** along the left edge choose an entry within the selected top bookmark.

Not every modal uses both sets, and a modal may use none. On load, the first bookmark of each set is
selected (the leftmost top bookmark and the topmost left bookmark). The selected bookmarks are
visually distinct. The content area sits to the right of the left bookmarks.

| Modal | Top bookmarks | Left bookmarks |
| --- | --- | --- |
| Inn (Town repair) | Town places | Upgrade levels of the selected place |
| Library | Areas, plus a separate Superbosses bookmark for stages 41 and 42 | Stages of the selected area |
| Quest Board | Areas | Stages of the selected area |
| Bar | Gold → XP and XP → Gold (the trade direction) | None |
| Smithy | Weapon families | Individual weapons of the selected family |

Grouping stages by area keeps the left bookmarks short (about five per area), so no long scrolling
lists are needed.

The Barracks skill board does **not** use the book look.

**Reached stages:** the Library and Quest Board list only the areas and stages the player has
reached. Unreached ones are completely hidden: no question marks, silhouettes, empty slots, or other
placeholders. **During development**, until runs exist and the reached stage is tracked, they may
list every stage that has a monster (the Quest Board only stages 1–25).

## Inn: Town repair modal

Opened from the Inn. Used to inspect and buy repairs and upgrades for every Town place.

### Bookmarks

- **Top bookmarks:** every Town place that can be repaired or upgraded. The Inn has no upgrades, so
  it gets no bookmark. Once every place is at its maximum level, the **Monument** also appears.
- **Left bookmarks:** the upgrade levels of the selected place.
  - **Target:** only the next level's bookmark is active; earlier levels are greyed out.
  - **For now:** every level's bookmark is shown and clickable.

### Content

From top to bottom:

1. The place name, for example **Library**.
2. The level change, for example **0 -> 1**.
3. A large image of the place. Individual images will be provided later; until then, use
   **/town/library/bib-day.png** for every place.
4. A short explanation of what the repair or upgrade changes, for example **Keep track of your
   enemies** (Library repair) or **Track every enemy's skill** (Library upgrade).
5. The cost.
6. A large **Upgrade** button.

### Cost display

Costs are shown in a wrapping flex grid: entries take the horizontal space they need and flow onto
another row when necessary. Only the resources the upgrade uses are shown, always in this order:
Gold, Wood, Silk, Metal, Crystal.

Each cost entry shows the resource icon and **current amount / required amount**. The current amount
is tinted green when the player has enough and red when not.

### Upgrade button

- Enabled only when the player has every required resource; greyed out and unusable otherwise.
- Buys the selected repair or upgrade, deducts its costs, and refreshes the displayed level and next
  upgrade.
- A place at its maximum level cannot be upgraded.

## Library: monster manual

- **Top bookmarks:** the reached areas; the superbosses get their own bookmark.
- **Left bookmarks:** the reached stages of the selected area. Selecting a stage shows its monster.

What the repair and the upgrade unlock, and how skills become seen, is in `town.md`. Parts marked
*(upgrade)* below appear only with the upgraded Library.

### Content

From top to bottom:

1. The monster name. A boss shows a boss icon next to its name, read from the monster's boss marker.
2. A large image of the monster.
3. A two-column statistics grid.
4. A status-resistance and defensive-traits row spanning both columns.
5. The symbol legend, one row spanning both columns.
6. The skill table *(upgrade)*.

### Statistics grid

Left column:

- **HP:** maximum HP, for example **HP: 100**.
- **ATK** *(upgrade)*: damage per hit of the monster's basic attack, for example **ATK: 12**. A
  multi-hit attack shows damage × hits, for example **ATK: 5 × 2**.
- **SPD** *(upgrade)*: the time between basic attacks, for example **SPD: 2.0s**.
- **Drops** *(upgrade)*: icons for the materials the monster can drop. Gold and XP are default
  rewards and are not listed. Drop chance and amount are never shown.

With four rows, the left column lines up with the four damage-type rows on the right.

Right column: the response to each damage type, as a damage-type icon and a response symbol for
Physical, Fire, Ice, and Thunder.

### Status resistances and defensive weaknesses

A single row of icons between the statistics grid and the legend:

- The response to **Poison** and to **Stun**, with the same symbols as the damage types.
- Whether the monster is **weak to DEF**: it attacks with many small hits, so flat DEF per hit blocks
  a large share of its damage.
- Whether the monster is **weak to AGI**: it attacks with big, slow hits, so each evasion charge
  avoids a large amount of damage.

The Poison and Stun responses are resistances; DEF and AGI are weaknesses that tell the player which
defensive skills pay off. Show all indicators that apply. Icon assets will be provided later.

### Legend

Directly below the statistics grid, this exact single-row legend:

**◎ = Weakness   △ = Resistance   ⨉ = Immunity   + = Absorb   ◯ = Normal**

Absorb applies only to damage types; Poison and Stun never use it. All these symbols, `+` included,
are placeholders until SVG icons are provided.

### Skills *(upgrade)*

A two-column table of the skills this monster has been seen using:

| Skill | Description |
| --- | --- |
| Voltage | High damage Thunder attack |
| Curse | Applies Curse to you |
| Blow | Lowers attack speed |

These rows are examples. The table has three rows (a monster has up to three skills); unseen skills
and unused rows stay empty rather than showing unknown entries.

### Open

- How an attack's elemental component appears in ATK (for example **5 + 10 Fire**).

## Quest Board

- **Top bookmarks:** the reached areas that have quests (stages 1–25, so at most five areas).
- **Left bookmarks:** the reached stages of the selected area. Stages 26–42 never get a bookmark.
- Selecting a stage shows that monster's quests.

### Content

From top to bottom:

1. A title with the monster's name, for example **Slime Quests**.
2. A large image of the monster.
3. Four quest buttons.

### Quest buttons

Each quest is a large, simple button with a brown, paper-like look, showing the quest description
and its progress below it, for example **Kill within one second — 0 / 1** or **Kill 10 times — 8 /
10**. Progress updates as the player advances the quest.

| State | Look | Click |
| --- | --- | --- |
| In progress | Description and progress, normal brown paper | Does nothing |
| Ready to claim | Description and progress, with a subtle glow | Claims the reward |
| Claimed | Description and progress replaced by the reward received (icon and short label) | Not interactive |

## Bar: exchange

Two top bookmarks choose the trade direction: **Gold → XP** and **XP → Gold**. No left bookmarks.

- The main row holds the **input** currency's field and the **output** currency's field, each label
  with its icon. Between them, a small arrow points from input to output, with the current exchange
  rate directly above it, for example **20%**.
- The input (first in the selected bookmark) is editable. The output is read-only and shows what the
  player will receive. Switching bookmarks swaps the two currencies.
- Below the row, one large **Accept Trade** button.
- Changing the input immediately recalculates the output with the current Bar rate.
- Accept Trade removes the entered amount from the input currency and grants the shown output.
- The button is unavailable when the amount is zero, invalid, or greater than what the player has.

## Smithy

- **Top bookmarks:** the weapon families. **Left bookmarks:** the individual weapons of the selected
  family.
- A weapon the player cannot build yet is still shown in some form.

### Open

- The Smithy's content layout.
