# Clickscape dev bible

Read this before every change. These are the game's fixed rules: if a change would break one, stop and ask first. When a new rule is agreed, add it here in the same update.

## 1. Hard rules

### Names and wording
- **No RuneScape names or terms anywhere a player can see them.** That covers items, monsters, places, activities, achievements, titles and descriptions. When in doubt, rename.
- **Skill names:**

  | Old name | Name to use |
  |---|---|
  | Hunter | Trapping |
  | Prayer | Spiritualism |
  | Fletching | Woodworking |
  | Magic | Spellcasting |
  | Ranged | Archery |
  | Herblore / Herbalism / Alchemy | Brewing |
  | Firemaking / Alchemy (the old one) | Dark Magic |
  | Runecraft | Spellcraft |
  | Construction | Carpentry |
  | Slayer | Boss Hunter |

- **Metal names:**

  | Internal | Name to use |
  |---|---|
  | iron | Ferrous |
  | bluesteel | Blue Steel |
  | ancientmetal | Ancient |
  | dusksteel | Shadow |
  | dragon | Demonic |
  | primal | Gold Steel |

  `*_scimitar` items are called "Sword". Woodworking tiers are named after their anchor wood, never a metal.
- **Other renames:**
  - Runes are Glyphs.
  - Clue scrolls are riddle boxes.
  - Caskets are chests.
  - The Grand Exchange is the Trading Post.
- **No em dashes in stories or flavour text.**

### XP and progression
- **One XP rule** (module `xprule`): XP per item = curve(level) × work. At ascension star ★k, XP pace is ×1.05^k on top of the ★0 pace with that star's tools. Upgrades (crew, sheds, village, house) make it faster on top of that.
- **Never make XP depend on the player's own speed or variable starting conditions.** No targets that move with XP/s, no "time to 99" simulations that rescale XP. Pace comes from the maths, and you check it by checking the maths.
- **No per-skill XP multipliers.** Every training action of every skill sits on the same curve. The only exceptions are listed in `xprule`: Farming plots, Thieving stalls, Dark Magic melting, combat, one-off house builds, binds and worked stages.

### Game rules locked in
- **Proficiency** grows faster on resources you out-level: ×1 at the resource's level, +1× per 15 levels above, up to ×5. XP per item still follows the one curve.
- **Training camp:**
  - Drilling yourself counts as two trainers.
  - One session per skill at a time, whether it's the crew or you.
  - A fight ends your own drill.
- **Arrow coatings** use common materials only, never loot-box items like nests. One coating covers 25 arrows.
- **Chance Cards** are never guaranteed on opening the game. An overdue card survives a reopen 1 time in 4.

### Art
- **Use the existing art, never emojis, for anything a player looks at often.**
- **Art comes from ChatGPT packs.** Make one folder per request, each with its own `PROMPT.txt` and style references, zipped as `clickscape-art-packN.zip`. Higgsfield is not used.
- **Layered skill scenes:** never trim a scene if anything that changes with upgrades (features, racks, workers) or any hotspot would be cut.
- **Item icons** are 128 px transparent webp in `art/i/`, cut with an alpha-bbox crop at about 86% fill.

### UI
- **Mobile first.** Keep screens short, put clear information first, and avoid wasted space.
- **Stock against needed** shows the player's real stock, for example `329/10`, in the short format (999, 1.2k, 99.9k, 100k, 1M, 1.1M, 100M, 1B) with the bank's colours.
- **Crafting-style screens** use the two-pane list and detail menu everywhere it fits.
- **Skill tile tool badge:** shows the better tool (yours or your crew's) inside a ring in the other one's tier colour. For example, a Ferrous pickaxe in a Bronze ring means one of you is still on Bronze.
- **At a cap, hide the button that can't be used** (hire, build and so on) and show a short note instead.

### Working with Daniel
- **Give hard numbers** and keep it concise.
- **Test visually before sending anything:** screenshots, plus the error check and the tutorial check.
- **Don't reference or build for removed systems** (see section 2).
- **Ask before deleting a whole feature.**

## 2. Removed: don't mention, don't develop
- Firemaking. Its place is now Dark Magic: the Dark Animus circle, melting and boons.
- Combat draughts (might, guard, aim, focus and battle potions), and the prayer potion.
- The Devotion trans perk.
- Daggers, which are retired.
- **Cut in v14.55.** These left gaps for the bossing pass:
  - Crypt chests
  - Portal Siege
  - Fight Caves and Inferno
  - Crystal and Corrupted Trial
  - Horde Assault
  - Sunken Citadel
  - Crimson Theatre
  - Tombs of the Sun
  - Divine War bosses (Grukk, Skyreaver, Seraph Lyra, Krazh, Nyxara)
  - The Delve
  - Echo raids
  - The fleet
  - Supply Runs
  - Guild investments
- Riddle box "third age"-style loot: Firstborn gear, (t)/(g) trims, berets and similar. Riddle boxes themselves stay.

## 3. Planned passes (not started)
- **Bossing pass:**
  - Fill the gaps the v14.55 cuts left: raids, minigames and the Divine War boss slots, their gear and their collection log pages.
  - Rework Boss Arena perfect kills. These are the rhythm-timed fights, where a fight won without breaking the beat streak counts as Perfect. Keep the idea.
- **Riddle boxes:** a new super-rare reward table to replace the removed third-age-style loot.
- **Relics and sigils:** needs a pass.
- **Transcend:** keep developing it alongside ascension.
- **Apotheosis:** shows "Coming soon" at launch.
- **Tutorial:** waiting on a full brief from Daniel.
- **Bank and inventory tidy:** waiting on Daniel's screenshots.
- **XP play-test** of the one XP rule.
- **Wheelbarrows idea (Farming):** a uses-based consumable. Parked until fairness and display are worked out.

## 4. Build and test
- **Source:** `src/*.js`, loaded in the order of `src/order.txt`. Each module is its own script, so top-level `const` names must be unique across all modules. Wrap functions with `fn = ((o) => function () { ... })(fn)`.
- **Build:** `tools/ship.sh <version>`. This runs `build.js`, which minifies with terser, then `precalc.js`, which bakes the start-up tables.
- **Tests:**
  - error check: every view and skill page, 0 page errors;
  - tutorial run;
  - screenshots of anything changed;
  - for speed work, a data snapshot diff (actions, monsters, items, rates must be identical).
- **Ship:** `clickscape-v<ver>-test-site.zip` with index.html, app.js, style.css, sw.js, manifest, icons and art. Say whether the art folder changed.
- **Keep this file in the repo root and in the zip.**
