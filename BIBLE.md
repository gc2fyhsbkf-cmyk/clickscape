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
- **Blessings (Spiritualism):** your taps and your crew in the blessed skill work 20% faster, and Spiritualism earns a copy of 20% of that skill's XP. The blessed skill's XP per action never changes (no per-skill XP multiplier). 10 min per blessing, stacking to 1 hour.
- **Byproducts:** gathering sometimes gives a side material on top of the main item (you always keep the main item). They exist to fix awkward recipes, not to add chores. Current rates:

  | Byproduct | From | Rate | Used for |
  |---|---|---|---|
  | Tree sap | Woodcutting, any tree | 1 in 10 logs | Ink (Brewing) |
  | Glowing / Dense / Bitter sap | Woodcutting (a sap roll turns rare) | 1 in 5 saps, about 1 in 150 logs each | Searing Pitch / Tempering Oil / Arrow Venom (arrow coatings) |
  | Fish oil | Fishing, any catch | 1 in 2 | Every slaying oil (in place of raw fish), Searing Pitch |
  | Stone dust | Mining, any rock | 1 in 3 ores | Earth glyphs (Spellcraft, in place of limestone blocks) |
  | Ashes | Dark Magic, melting fuel | 1 in 2 items | Shadow glyphs, demon oils (was combat-only after Stoking went) |
- **Brewing ingredients:** basic oils = bones + magic herb + fish oil; basic lacquers = bones + magic herb + tier logs; tiers II and III add holy water. Graded (Super to Ultimate, Transcendence 1 to 4) = the same plus a part from the monster type the coat works on, scaled up: magic herb tier = recipe tier + grade (capped at VII), fish oil (tier × (grade+1)) or tier logs + sap (tier × grade), more bones, Kingsroot at Ultimate. No ingredient may sit far below the recipe's level.
- **Herbs:** only the 7 magic herbs (I to VII), Kingsroot and the star herbs exist. The 12 old herbs (Ghostsage, Embercress, Frostmint, Halowort, Mendleaf, Sunfennel, Dozebloom, Ironroot, Briarrose, Rockroot, Fangbane/Wolfsbane, Duskbell) are swapped for the magic herb of their tier everywhere; Salamander Eye, Scalethorn and the Newt pond are gone.
- **Riddle Boxes:** one plain Riddle Box drops everywhere; the player picks the difficulty when starting it. Difficulties open by **earned total level** = current levels + each skill's cap for every star it has (ascending resets a skill to 1, so plain total level drops; earned total never does): Easy 0, Medium 300, Hard 1,200, Elite 2,200 (all-99 with no stars is 2,079, so Elite needs a couple of stars). Steps come from the player's own unlocked content (lower part of what they have on Easy, top part on Elite; stars only from starred skills). Loot tier = the best bar the player can smelt (Easy −1, Hard +1 a quarter of the time, Elite +1). Common loot is fish, logs, ore, bars and herb seeds from the player's own unlocked range. Rolls: 2 / 2–3 / 3 / 3–4. Chance Card: never on Easy/Medium, 15% Hard, 25% Elite, max 1. Never a box, key or chest inside a box. The big-reward table is still to design (backlog).
- **Riddle Box steps** are our own, built from the game's items: riddles, skill tasks, hand-ins, kills, spot the difference, find it in the pile, line them up (lowest level to highest), pairs (memory grid), what does it make (recipe), odd one out. Only use things the player has unlocked. Never copy RuneScape step types (no anagrams, emote clues, coordinates, sliding puzzles or light boxes).
- **Riddle Box mini-games** (WarioWare-style: one-word prompt, a few seconds of play, "GREAT!"): Forge strike, Bite!, Timber!, Lock picking, Herb sorting. Skill-themed, built from the game's own scenes and items. A miss only restarts the attempt; harder boxes tighten the window and need more hits. More can follow the same pattern (target to hit, never a high score).
- **Item pages must be true:** every item that a recipe needs has a "Where to get it"; every material lists what uses it; nothing lists retired recipes, cut bosses or removed systems.
- **Spellcraft makes scrolls and glyphs.** The old rune system is gone; never write runes or rune altars.
- **Meals (planned, v14.68):** a meal is a structural base (bread, pastry, bowl) plus an amount of heal from a food group (fish, meat, veg), filled from your lowest-heal food first. It heals less than went in but more per food-bag slot than any single food. The bag holds 20 of one food (+2 per larder level).

### Art
- **Use the existing art, never emojis, for anything a player looks at often.**
- **Art comes from ChatGPT packs.** Make one folder per request, each with its own `PROMPT.txt` and style references, zipped as `clickscape-art-packN.zip`. Higgsfield is not used.
- **Layered skill scenes:** never trim a scene if anything that changes with upgrades (features, racks, workers) or any hotspot would be cut.
- **Item icons** are 128 px transparent webp in `art/i/`, cut with an alpha-bbox crop at about 86% fill.

### UI
- **Home screen:** banner, current activity, pinned recipes (only if any are pinned, max 3), events, daily objectives, quick links, crews. Don't add more cards without asking.
- **Welcome back:** shows what each crew made, when and why a crew stopped (ran out of X, locked), which crews rested (not on a Night team), and at most one tip.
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

## 1b. Anchor tiers (metal, wood, tools and armour)

**What an anchor is.** An anchor is the level at which a new tier opens across every skill at once. Each anchor pairs one metal with one wood:
- The metal's ore and bar open at the anchor level.
- The matching wood opens at the same level.
- Tools made from either at that tier are worn from that same level and count as the same tier: a Ferrous pickaxe and an Elm fishing rod are both tier 2.
- The tier number, not the material, is what the game balances on: tool multipliers, drill levels, loot tiers, the skill-tile tool ring and so on.

| Tier | Anchor level | Metal (ore → bar) | Wood (logs) | Tools worn from | Tools made at |
|---|---|---|---|---|---|
| 1 | 1 | Bronze (copper + tin, bar 1) | Wooden (Logs, 1) | 1 | Smithing 4–14, Woodworking 6–14 |
| 2 | 46 | Ferrous (ore 46, bar 46) | Elm (46) | 46 | Smithing 46–48, Woodworking 46–48 |
| 3 | about 80 | Gold (ore 80, bar 84) | Ironwood (75) | 80+ | Woodworking 85–86 |

- **Tier 3 is out of line today:** Gold opens at 80/84 but Ironwood at 75. Line these up when tier 3 gets its pass.
- **The other woods are for training and recipes, not tool tiers:** Spruce 15, Ash 30, Cedar 60, Redwood 90.
- **Star tiers:** Steel, Blue Steel, Ancient, Volcanic, Shadow, Demonic and Gold Steel, and the star woods (Pine, Birch, Maple, Arcane, Mystical, and Ascended through Primordial) open through ascension stars, not by level. In the data their level shows as 9999 until the star unlocks.

**Which tools are metal and which are wood:**
- **Metal, made at the anvil (Smithing):**
  - Hatchet (Woodcutting)
  - Pickaxe (Mining)
  - Smith's Hammer (Smithing)
  - Frying Pan (Cooking)
  - Hoe (Farming)
  - Lockpicks (Thieving)
  - Whittling Knife (Woodworking)
  - Binoculars (Trapping)
  - Chisel (Spellcraft)
  - Saw (Carpentry)
  - Crucible (Dark Magic)
- **Wood, made at the bench (Woodworking):**
  - Fishing Rod (Fishing)
  - Bowl (Brewing)
  - Crafting Box (Crafting)
  - Moonflame Brooch (Spiritualism)
- Each tool exists once per tier, named after that tier's metal or wood. For example, the Ferrous Pickaxe pairs with the Elm Bowl.

**Armour, one set per combat style per tier.** Each set is 5 pieces, all needing the tier's bar. Make the 5 pieces, bind them into the set at Improve (+0), then work the set up to +5.

| Style | Skill | Made from | Bronze | Ferrous | Gold |
|---|---|---|---|---|---|
| Melee | Smithing (anvil) | bars only (plate) | 33 | 54 | 87 |
| Archery | Crafting | the tier's hide or lining + bars | 26 (Leather) | 55 (Hare-lined hide) | 87 (Wolfhide) |
| Spellcasting | Crafting | the tier's cloth + bars | 26 (Linen) | 55 (Fur-trimmed wool) | 87 (Wolf-lined cloth) |

- **Weapons and off-hands follow the same tiers:**
  - Melee weapons are smithed.
  - Bows, staffs and their parts (limbs, stave, shaft, staff head) are carved in Woodworking from the tier's wood, with metal parts from the tier's bar.
  - Armguards and tomes are crafted.
- **The rule:** a tier's tools, weapons and all three armour styles open within a few levels of its anchor. No style or tool line should lag its anchor by more than about 3 levels.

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
- **Riddle boxes:** a super-rare jackpot table (about 1 in 1,000 Elite boxes) to replace the removed third-age-style loot.
- **Relics and sigils:** needs a pass.
- **Transcend:** keep developing it alongside ascension.
- **Apotheosis:** shows "Coming soon" at launch.
- **Tutorial:** waiting on a full brief from Daniel.
- **Bank and inventory tidy:** waiting on Daniel's screenshots.
- **XP play-test** of the one XP rule.
- **Wheelbarrows idea (Farming):** a uses-based consumable. Parked until fairness and display are worked out.

- **×10 health display (v14.67):** show health, damage and heals ×10 everywhere (display only, the maths stays), so a salmon reads 90 and food can sit anywhere between, e.g. 92 or 95.
- **Meals (v14.68):** see the rule in section 1.
- **Village requests + Research notes (v14.69):** villagers post small cross-skill orders. Research notes are one-skill items giving double proficiency gain for 30 min; from village requests, the wheel (rare) and the daily challenge pool.
- **Village gating audit:** a table of every village upgrade and feature with a proposed skill-level or ascension-count gate, so the village keeps growing through AC1 to AC5. On hold until Daniel says go.
- **Super rewards and scene themes:** see section 3b.

- **Load speed round 3, retired recipes:** 2,868 of 4,869 recipes are retired leftovers still built at start-up. They can't simply be deleted: the level-layout maths still counts them (a test delete moved Marlin from 91 to 75 and changed 94 live recipes). Freeze every live level and XP first, then delete them and their source.
- **Item cleanup:** about 115 items with a source but no use (old trophies, star pelts and statues, star planks and slabs, totems, Crystal Shard, Obsidian Coin, Dragonheart, "Sleepless Demon" drops) and about 2,200 never-obtainable item definitions. Needs Daniel's call per group.

## 3c. Battery and CPU rules (v14.67)
Measured idle cost went from ~115 ms of script per second (14 to 16% of a desktop core) to ~30 ms (about 5%). Keep it there:
- **Nothing recomputes on a timer unless its inputs changed.** Heavy derived data (star XP, pace curves, loot tables) is cached against its inputs. Never scan all recipes inside a loop over recipes.
- **No work while hidden.** The game loop returns immediately when the app is hidden; on return it catches up (0.1 s steps under 30 s, offline catch-up beyond).
- **Full renders only when needed:** every tick for 3 s after input, then 2.5/s, then 1/s after 30 s idle. Counters and bars (liveUpdate) update every tick.
- **No forced layout in render hooks** (no getComputedStyle/offsetHeight after every render; use ResizeObserver).
- **Animations:** only transform and opacity, on real elements (not ::before/::after), and scenes pause their animations when scrolled off-screen. No backdrop-filter.
- Check with `idle.js` (busy %, script ms/s, style/layout per second per view) and `tim.js` (cost of every repeating timer) before shipping anything that runs on a timer.

## 3b. Outstanding art
Placeholders in the game until the pack lands. Make each its own folder in the next ChatGPT pack.
- **Byproduct icons (v14.60):** Tree sap, Glowing sap, Dense sap, Bitter sap, Fish oil, Stone dust. Today they are tinted copies of the vial, beast oil and diamond dust icons.
- **Village requests (v14.69):** a request board feature for the village scene, a request card frame, and a Research notes icon (one base icon, tinted per skill, or 20 small variants).
- **Meals (v14.68):** one icon per meal (fish sandwich, meat pie, stew and so on). The bases (bread, pastry) already exist.
- **Packs 21 and 22:** Raw Primordial Eel and the rest of pack 22 (Daniel doing these).
- **Scene themes (super rewards):** see below.

**Super rewards and scene themes (idea, not started).** Very rare rewards that change how the game looks rather than its numbers:
- Sources: wheel jackpot, very rare skilling drops, seasonal events; possibly sold in the store version later.
- Seasonal themes: Christmas, Halloween. All-year themes: cyberpunk, steampunk, demonic, party, messy, ancient ruins.
- **Built (v14.61, test):** the overlay system in `402-themes.js`. Every `.sfield` scene gets a theme layer: colour grade, falling snow (two depths), garland along the top, snow drift along the bottom. Indoor rooms get the garland and a warm glow only (no snow indoors). Hotspots stay above the overlay and it never takes taps. Settings → Scene theme (Off / Christmas). The test build has Christmas on by default; later themes are earned rewards. Art in `art/thm/<theme>/`; the Christmas pieces are pack 23 (in since v14.62). Indoor rooms get garland and glow only; outdoor rooms (Farming, Trapping, Thieving, Agility) get the full snow set.
- The cost problem: one full theme is about 20 skill scenes plus the tool sheds and upgrade features in each. Ways to make it cheaper, in order of preference:
  1. **Overlay themes:** keep the base scene and add a theme layer (snow, pumpkins, bunting, neon trim, cobwebs) plus a colour grade. One overlay sheet per theme works across every scene. Cheapest, and it keeps every hotspot and upgrade layer lined up.
  2. **Theme one scene at a time:** each theme is a set of per-skill scene rewards (for example "Steampunk Forge"), so art ships one scene at a time and each one is its own rare find.
  3. **Full repaint** only for the best one or two themes, using the existing scene as the reference so all the feature positions stay the same.

## 4. Build and test
- **Source:** `src/*.js`, loaded in the order of `src/order.txt`. Each module is its own script, so top-level `const` names must be unique across all modules. Wrap functions with `fn = ((o) => function () { ... })(fn)`.
- **Build:** `tools/ship.sh <version>`. This runs `build.js`, which minifies with terser, then `precalc.js`, which bakes the start-up tables.
- **Tests:**
  - error check: every view and skill page, 0 page errors;
  - tutorial run;
  - screenshots of anything changed;
  - for speed work, a data snapshot diff (actions, monsters, items, rates must be identical).
- **Ship:** `clickscape-v<ver>-test-site.zip` with index.html, app.js, style.css, sw.js, manifest, icons and art. Say whether the art folder changed.
- **Speed work rules:**
  - Every change is checked with a data snapshot diff against the previous build (`snap.js`); it must show 0 differences.
  - Nothing may depend on how far loading has got: no values read "live" while passes are still running (the XP curve anchors are fixed constants for this reason).
  - Caches are read at the innermost level, so the passes wrapped around a function still run.
- **Keep this file in the repo root and in the zip.**
