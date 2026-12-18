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

### XP and progression (hard-coded since v14.68)
- **The XP shown is the XP gained. Always.** No multiplier of any kind touches XP on its way in: no buffs, perks, rooms, allies, collections, upgrades, pace corrections or "first run" bonuses. Test `q47` checks this for every skill at ★0/3/12 with every old buff switched on (189 of 189 exact).
- **Every number is a literal in `src/409-xpdata.js`:** XP and work per recipe (2,001 recipes), the level table, the combat level tables, the star scale per skill, Boss Hunter's per-level star scales, and combat XP per damage per monster. `src/410-xpfixed.js` locks each recipe's XP to its number; any code that tries to change it does nothing. Re-generate the data file only on purpose (`tools/gen_xpdata.js`), never at runtime.
- **The XP curve** (XP per unit of work by level): anchors 1: 3.1875, 15: 5.44, 30: 9.1167, 46: 15.15, 60: 23.0562, 75: 31.7611, 90: 42.875, then +0.740927 per level above 90.
- **Proficiency** raises XP per work by the curve: XP = recipe XP × curve(level + proficiency) / curve(level). Example: guppy (lv 1) at 80 proficiency = curve(81) = 36.2 per work, the same as a level-80 fish at 1 proficiency; that fish at 80 proficiency = curve(160) = 94.7.
- **Stars:** XP needed per level at ★k = level table × `XPD_STAR[skill][k]` (literal). ★0 is 0.857 for skilling skills (it folds in today's pace, so nobody levelled slower). Combat skills use their own fixed tables. Saves were converted once (flag `xpfix68`): every skill keeps its level and progress.
- **Combat:** XP per point of damage = `XPD_MON[monster]` (literal; 2.625 for a chicken), times the style share; Health gets × 1.33.
- **Never make XP depend on the player's own speed or variable starting conditions.** No targets that move with XP/s, no "time to 99" maths that rescales XP. Pace comes from the fixed numbers, and you check it by checking the numbers.
- **No per-skill XP multipliers.** If a skill paces wrong, fix its recipe numbers (XP, work, levels), never multiply.

**Pace check (v14.68): time to 99 at ★k ÷ time at ★0**, from the fixed numbers (best recipe at each level, with that star's tools). The rule this was meant to follow is 1/1.05^k (★3 0.86, ★6 0.75, ★12 0.56, ★18 0.42). **It doesn't: star pace needs the star pass** (fix the star recipes' XP/work and the star scales so the table follows the rule).

| Skill | ★0 | ★1 | ★2 | ★3 | ★6 | ★9 | ★12 | ★15 | ★18 |
|---|---|---|---|---|---|---|---|---|---|
| mining | 1.00 | 0.98 | 2.03 | 2.82 | 5.01 | 5.77 | 5.78 | 5.00 | 4.32 |
| smithing | 1.00 | 1.19 | 1.81 | 2.59 | 4.06 | 4.17 | 0.35 | 0.30 | 0.26 |
| darkmagic | 1.00 | 1.19 | 1.77 | 2.30 | 4.71 | 7.17 | 1.13 | 0.97 | 0.84 |
| fishing | 1.00 | 1.19 | 2.82 | 4.08 | 6.79 | 7.40 | 7.31 | 6.32 | 5.46 |
| farming | 1.00 | 1.25 | 1.74 | 2.27 | 4.75 | 7.29 | 1.16 | 1.00 | 0.86 |
| cooking | 1.00 | 1.31 | 1.99 | 2.58 | 5.50 | 8.39 | 1.25 | 1.08 | 0.93 |
| woodcutting | 1.00 | 1.17 | 2.29 | 3.19 | 5.63 | 6.32 | 6.25 | 5.40 | 4.66 |
| fletching | 1.00 | 1.14 | 1.74 | 2.38 | 4.55 | 7.03 | 0.92 | 0.79 | 0.68 |
| crafting | 1.00 | 1.24 | 1.60 | 2.25 | 5.51 | 8.67 | 1.11 | 0.96 | 0.83 |
| construction | 1.00 | 1.34 | 2.15 | 2.81 | 5.44 | 7.91 | 1.23 | 1.06 | 0.92 |
| spellcraft | 1.00 | 1.11 | 1.71 | 2.48 | 6.09 | 9.53 | 1.44 | 1.24 | 1.07 |
| thieving | 1.00 | 1.18 | 1.82 | 2.25 | 4.85 | 7.30 | 1.15 | 0.99 | 0.86 |
| brewing | 1.00 | 1.39 | 2.25 | 3.24 | 7.23 | 11.07 | 1.58 | 1.37 | 1.18 |
| hunter | 1.00 | 1.40 | 2.26 | 3.38 | 8.52 | 10.45 | 1.31 | 1.12 | 0.97 |
| prayer | 1.00 | 1.29 | 1.98 | 2.52 | 5.04 | 7.57 | 1.13 | 0.98 | 0.84 |

### Resource card (v14.68)
- Name; one line "Needs Lv X · N XP each · Master/Grandmaster" (the proficiency title, P50/P100; nothing before P50); proficiency with the next unlock written inside its bar; perks in a 3-column grid with item art. No stat boxes, no separate "next" line. 167px tall on mining (was 233).
- Resources under the card: 2-column rows (icon, name, count), 28px each, no header.

### XP stays fixed for built things too (v14.71)
- Housing builds, tool sheds and training camp yards used to set their XP from your current Carpentry level. Since v14.71 each one's XP comes from its own level and star only, so it never changes with your level.

### Skill features (v14.72)
- 15 features, each speeds one skill and is built with another skill's items. Levels 1 to 5 (first realm, skill Lv 1/15/30/43/60): +4% each. Then 2 levels per star, ★1 to ★17, opened at that star's Lv 30 and Lv 60 of the feature's skill: +2% each. 39 levels, +88% at max.
- Costs: levels 1 to 5 as before, but always from the first-realm XP table (they no longer grow when you ascend). Star levels use level 5's item (and the best item up to Lv 75 for the Lv 60 step) at (1 + star) × level 5's amount: ★1 2×, ★17 18×.

### Meals (v14.73)
| Meal | Base | Cooking Lv | Work | Food that goes in | Heals |
|---|---|---|---|---|---|
| Fish / Meat / Veg Sandwich | Bread | 20 | 50 | 400 healing | 320 |
| Fish / Meat / Veg Pie | Pastry (Lv 40, 2 grain) | 45 | 70 | 1,200 | 960 |
| Fish / Meat / Veg Stew | Stock (Lv 65, veg basket + vial of water) | 70 | 90 | 3,000 | 2,400 |
- Food goes in lowest-heal first, mixing kinds of the same group (fish: every cooked fish; meat: chicken, meat, bird; veg: raw veg and the veg soups and stews). XP is the curve at the meal's level × work, fixed.

### Level tables (v14.75)
- **Every level table is scaled by one factor, never reshaped** (Daniel: cutting the top makes it plateau; the curve must feel the same, only smaller). v14.75: ×0.363979, so level 99 at ★0 = 1.7M XP (was 4.67M). Saves keep level and progress (flag `xpfix75`). On Daniel's save the crew-only hours to 99 became: Smithing 16.6, Woodcutting 15.7, Fletching 25.2, Construction 30.7, Mining 46.7, Cooking 45.8 (from 45 to 128 before).
- Combat tables are scaled the same way but are still far larger (Attack 99 needs about 9.3M from Lv 47): combat XP needs its own look, with the training camp.
- v14.73: every level table (skills and combat) was ×0.8 of v14.68: 25% faster to every level, everywhere, as a literal change in `409-xpdata.js`. Saves keep their level and progress (flag `xpfix73`). Estimated hours to 99 at ★0 with 10 workers and the tier tools (best recipe, no material gathering): farming 5.8, most skills 9.6 to 12.6 (median 10.7). Daniel's real save will be the real test.

### Health display (v14.69)
- Health, damage, max hit, heals, damage per second and damage taken show ×10 (display only; `hpD()` in `005-game.js`). A Salmon reads "Heals 90", a level-10 Health player has 100 HP. Never show the raw number to the player.

### Compact screens (v14.68 to v14.69)
- Text-heavy panels get trimmed rather than stacked: one-line summaries, icons with numbers, chips in a row. Missing materials on a crafting card are one row of chips ("Get Copper Ore › Mining"). The tool belt is small tiles with no "empty" label. The jewellery note is one line.

### No XP bonus text (v14.73)
- Text that promised XP from pets, collection log pages, achievements, the bestiary, the wardrobe, mastery medals, prestige stars, set bonuses and the beginner boost was rewritten to the effects that still exist (speed, damage, luck, sell prices). Still to decide: catch-and-release fishing (+25% XP was its only point), the Genie (+10% XP for 10 min), the "Quick study" upgrade and the "Grand Tome": each did only XP.

### Perpetual goals (v14.74)
- The board (3 goals) is no longer a random draw. Every candidate gets a priority = its tier + how far behind it is, and the board takes the highest, mixing kinds and skills:
  | Goal | Tier | Behind by |
  |---|---|---|
  | Equip a better tool | 5 | levels under the best tool you can use |
  | Tool shed tier | 4 | tiers your level already allows (any tier, not just the first two) |
  | Village house level | 3.6 | levels under your best house while its skills are within 15 levels of that house's; never built while its skills average 15+ |
  | Skill level | 3.2 | 10s of levels under the median skilling level (only when 10+ under) |
  | Feature level | 2.6 | levels its skill already allows (small weight per level) |
  | Gear, kills, gathering, village request | 1 to 2 | filler |
  Priority = tier + 1.5 per step behind (features 0.4). A low tier that is far behind still comes first: a skill 40 levels under the rest (3.2 + 6) beats a shed one tier behind (4 + 1.5).
- On Daniel's save (18 Dec) the board reads: build the Farmstead (never built, its skills average 45), reach Dark Magic 40 (18 under the median), build the Hammer Rack (gold tier is due at Smithing 81).

### Engagement audit (Daniel's save, 18 Dec, 9.9 days, 13.8M XP)
- Used: every skilling crew, tool sheds (all at iron), houses (5 of 8, level 1 to 2), features (6 built), daily objectives, perpetual goals, rival weekly, clue scrolls, two adventure books, bird houses, commissions, prize wheel (trinket set done), Rogue costume, two rings, Dark Magic transmuting.
- Barely: combat (1,049 kills, Moss Giant at most, bronze/iron gear, Magic 16), Farming (crew only, no plots), Carpentry builds (no workbench crew), smelting (no furnace crew).
- Never: Boss Hunter, garrison, linked buildings, quests, raids, bosses, delves, crypt, expeditions, voyages, kitchens, shops, guild, well, academy grounds, ascension (so relics and boons, which come with ascending, never showed).
- Corrections (Daniel): Farming is used through its crews (the manual plots are a separate, unused system); training camp yards are built (attack, defence, ranged) but their XP needs work; the museum takes dig-site artefact sets and is empty in the save; pets are under More → Goals & collections, none owned.
- Daniel's calls (18 Dec): garrison off for now (v14.75: no raids, panel hidden, code kept); Boss Hunter needs a pass; expeditions and the like are mostly not of interest; training camp XP needs work.

### Items (v14.74)
- Deleted: the old Herbalist's Rest herbs and their seeds, the old draughts, glyphstones, the cut wind/water/lightning scrolls and every item only a retired recipe made (377 items). Items a save holds are sold for their value.
- Retired recipes (974, `tools/del_acts_v74.json`) are deleted 11 s after load (v14.75). Item prices are worked out at load from the recipes ("prices from effort", `econRevalue`), so deleting earlier moved them; after load nothing live changes (checked against v14.73: 0 recipe, item, monster or tap changes). Tap power never came from the recipe list: it is your tool's tier against the tier of the recipe you're on; a fresh save's Brewing station pointed at a retired recipe, and now moves to the best live one. To do: freeze item prices as literals like XP.
- Camp beds already use pelts (badger, boar, wolf) and village house Bedrooms use camp beds. Fox (Trapping 58), otter (68) and bear (90) pelts and all star pelts have no use; the anchor rule puts fox and otter between iron (46) and gold (84), so they need a home outside armour.
- Sleepless Demons (Goblin 28, Hobgoblin 60, Knight 126, Dragon 135) are live monsters in the Badlands; their Ether and the Ancient Emblem/Totem/Statuette/Relic drops do nothing.

### Game rules locked in
- **Proficiency (core rule, Daniel's design):** proficiency raises a resource's **XP per work** (plus perks like a chance of an extra item), so a low-level resource worked up to high proficiency stays a real option when you're far above it. Example of the shape: at Fishing 80, guppies at 80/100 proficiency should give XP per work comparable to (slightly above) a level-80 fish at 1/100. Time put into the level-80 fish takes it past anything guppies can reach. Proficiency **gain** is faster on resources you out-level (×1 at the resource's level, +1× per 15 levels above, up to ×5); a resource at your own level gains at the standard rate. This is the one thing allowed to raise XP per work, and it follows a fixed formula (no dynamic correction).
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
- **Meals (built v14.73):** a meal is a structural base (bread, pastry, bowl) plus an amount of heal from a food group (fish, meat, veg), filled from your lowest-heal food first. It heals less than went in but more per food-bag slot than any single food. The bag holds 20 of one food (+2 per larder level).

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

- **Before raising a "system" with Daniel, check this bible first.** If it's listed as removed or not his, don't mention it. If it has no screen a player can reach, it's dead code: list it for removal, don't describe it as a feature.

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

### Not Daniel's systems: remove, never raise again (decided 18 Dec 2026)
Code from earlier builds that Daniel never asked for, never saw, or doesn't use. Delete it and its XP effects; don't bring it up as a feature again.
- **Faction reputation / Contracts.** Code deleted in v14.69 (`047-ext41.js` is a stub that keeps the boot chain). Its 5 faction wardrobe items no longer exist.
- **House rooms** (the "House" screen with gather/make/combat rooms). Code deleted in v14.69.
- **The speedrun challenge's XP bonus.** Removed. (The Challenges screen itself stays: it's where the Home screen's Daily objectives card goes.)
- **Past-life memory** (bonus XP after ascending until half your old level). Remove.
- **Mentor specialists, codex sets, the Devourer ally.** No screen and no XP effect since v14.68. The code is left in place because it shares modules with live features (crew specialists, Collections, gamebook codex); it's about 1% of the code, so deleting it gains no load time. Delete it only when those modules are touched for another reason.
- **XP multipliers of any kind.** XP per action is a fixed number and is exactly what the player gets. No bonus, buff, upgrade, perk, ally, room or collection may multiply XP. Upgrades make things faster (taps, crew, tools), never more XP per action.

### Kept, but with no XP effect
- **Camp beds** (Woodworking, e.g. the Elm camp bed): for the **Training camp**. Unchanged.
- **Pelt "Bedroom" beds** on the Village screen: their only effect was +1% XP per bed, so the panel is hidden (v14.68).
- **Prize wheel trinkets:** a fun collectable. Completing the set gives +5% coins from everything (v14.73).
- **A Bright Idea (wheel, was "Surge"):** +10% taps and crew speed for 20 minutes. No XP effect. Icon: lit bulb (art pack; old surge art until then).
- **Research Notes:** read to pick a skill; proficiency gain ×2 in it for 30 minutes. From the prize wheel, daily objectives (1 in 5) and weekly objectives. Icon: art pack (ink placeholder).

### Hidden "pace correction" multipliers (Claude's, removed in v14.68)
starXp, PACE_K, xprWant, paceF / PACE.H / PACE.SKF, XPC_F per-level star curve, the per-skill PACE_TWEAK (Mining 1.0, others 1.2, combat 1.5), the never-Transcended ×1/0.9, and the combat XP conversions (×5, ×0.6, ÷2, monster-level log factor, per-minute conversion, level cap). They broke the XP rule. Replaced by hard-coded XP per action and per level.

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

- **Meals (v14.70):** see the rule in section 1.
- **Village gating (queued, table below waiting for Daniel):** gate village upgrades and features by level (skill levels, total level, ascension count). The rule, loosely: leave plenty of headroom so the village keeps growing for ascended players, and new upgrades and features can slot in above today's top.

  | Village part | Today | Headroom today | Proposed |
  |---|---|---|---|
  | Houses (8, worker cap per station) | levels 0 to 54: 3, 5, 8, 12 workers (v14.75; was 3, 5, 7, 10), then each star adds 3 levels (★s: 10s+3, 10s+6, 10s+10), so ★17 tops out at 180 per station | to ★17 | keep (approved) |
  | Skill features (15, e.g. Mine Cart Rails, Fish Barrel) | **built v14.72:** 5 levels in the first realm (+4% speed each), then 2 per star ★1 to ★17 at that star's Lv 30 and Lv 60 (+2% each); 39 levels, +88% at max | to ★17 | done |
  | Linked buildings (Foundry, Bowyer's Hall, Smokehouse, Fish Market) | open when both features are level 3; 3 levels; coins and materials | stops at level 3 | **paused (Daniel not sold yet)** |
  | Garrison | no gate, unlimited levels (coins, planks, bars); raids stop growing after 20 raids | unlimited but nothing to aim at | **paused** |
  | Training camp yards (4) | 3 levels per metal tier, needs the matching Carpentry star | to the top metal | keep (approved: tiers carry it) |
  | Tool sheds, shops, rooms | follow tool tier and Carpentry star | to ★17 | keep (approved) |
  | Village requests (new) | follow your skill levels | grows with levels | keep |

- **Village requests (built v14.71):** three requests at a time on the Village screen (under "Around the village"). Each comes from a villager of one house and asks for one item from each of that house's skills (from the better half of what you can make). Amounts: 25 if the recipe is below Lv 30, 15 below Lv 60, else 10. Reward: coins = 2 × the items' value; 1 in 4 also pay Research Notes. **Big orders (v14.72):** 1 in 10 requests asks for 4 × the amount (e.g. 100 bars), pays 3 × value and always Research Notes. A filled slot gets a new request after 20 minutes; Swap costs nothing but leaves the slot empty for 1 hour (the next villager comes along then). No XP.
- **Super rewards and scene themes:** see section 3b.

- **Load speed round 3, retired recipes:** 2,868 of 4,869 recipes are retired leftovers still built at start-up. They can't simply be deleted: the level-layout maths still counts them (a test delete moved Marlin from 91 to 75 and changed 94 live recipes). Freeze every live level and XP first, then delete them and their source.
- **Item cleanup (table v14.73, for Daniel):** items you can get whose only use is melting for Dark Animus:
  - Star pelts (Dawnstag to Firstbeast, 9) and star statues (Carpentry 150 to 500, 9): they were for the pelt Bedroom beds, hidden in v14.68 because their only effect was XP. Proposal: pelts build the house Bedrooms (night teams), statues go in the Museum.
  - Old herbs sold by Herbalist's Rest (Ghostsage, Halowort, Briarrose, Embercress, Frostmint, Mendleaf, Sunfennel, Dozebloom, Ironroot, Scalethorn, Rockroot, Fangbane, Duskbell, Salamander Eye): left from the old herb system. Proposal: take them out of the caravan.
  - Boss trophies (Wyrm King heads, Hive Queen head, Rimewyrm head, Hydra's Claw, Serpenta's Scales, Dragonheart, Mole Skin, the 4 jars): proposal: Museum exhibits.
  - Sleepless Demon drops (Ether, Ancient Emblem, Totem, Statuette, Relic), Obsidian Coin, Crystal Shard, Fire Orb, Battlestaff, Burrbark, Frostberries, Profane Wine, Crushed Nest, Moonlight Moth, Riddle Key: proposal: cut, or Daniel names a use.
  - Planks and slabs nothing uses (Ironwood, Magic, Elder, Ancient Mystical, Ascended planks; Granite slab): proposal: use them in house and shed builds.
  - Fox, Otter, Bear hide and lined cloth (6) and Sapphire/Emerald dust: intermediates with no recipe after them. Proposal: cut.
  - About 850 more item definitions can't be got at all (old draughts `dmp_*`, glyphstones, old furniture, mending brews, wind/water/lightning scrolls): delete with the retired recipes.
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
- **Pack 24 (sent 18 Dec):** in since v14.70: A Bright Idea bulb (`sp_bright`), Research Notes, the four saps, Fish Oil. Still to come: Stone Dust, nine meals.
- **Pack 25 (sent 18 Dec):** Party, Demonic and Ancient scene themes (top strip, bottom strip, particles each).
- **Byproduct icons (v14.60):** Stone dust is still a tinted copy of the diamond dust icon (saps and fish oil done in v14.70).
- **Meals:** nine icons (fish/meat/veg × sandwich/pie/stew), asked for in pack 24. Built in v14.73 on the bread, apple pie and vegetable stew pictures until they arrive.
- **Packs 21 and 22:** Raw Primordial Eel and the rest of pack 22 (Daniel doing these).
- **Scene themes (super rewards):** see below.

**Super rewards and scene themes (idea, not started).** Very rare rewards that change how the game looks rather than its numbers:
- Sources: wheel jackpot, very rare skilling drops, seasonal events; possibly sold in the store version later.
- Seasonal themes: Christmas, Halloween. All-year themes: cyberpunk, steampunk, demonic, party, messy, ancient ruins.
- **Built (v14.61, test):** the overlay system in `402-themes.js`. Every `.sfield` scene gets a theme layer: colour grade, falling snow (two depths), garland along the top, snow drift along the bottom. Indoor rooms get the garland and a warm glow only (no snow indoors). Hotspots stay above the overlay and it never takes taps. Settings → Scene theme (Off / Christmas). The test build has Christmas on by default; later themes are earned rewards. Art in `art/thm/<theme>/`; the Christmas pieces are pack 23 (in since v14.62). Indoor rooms get garland and glow only; outdoor rooms (Farming, Trapping, Thieving, Agility) get the full snow set. Since v14.69 the Wild Combat scene gets it too (outdoor). Home, Village and Bank have no scene picture, so nothing to dress.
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

### Worn equipment and tool rings (v14.77)
- Worn equipment is always the style-tab layout: Melee / Archery / Spellcasting tabs, the doll, and armour, weapon and shield cards. The older 10-slot paper doll with the tiled floor is gone (v14.69 to v14.76 showed it when the heading was tapped, and v14.69 to v14.76 hid the tabs when folded: a mistake).
- Skill-card tool badge (Daniel's tier ring, v14.57): the icon is the better of your tool and your crew's; the ring is the colour of the lower one. v14.77 fixes a later pass that coloured the ring by the crew's tool every time.
- Known: on the first load after a level-table change, the Welcome back summary shows levels from the old numbers (e.g. "Fishing 97→99"); the real levels are right once it's closed.

### Network (v14.76)
- Never bulk-request art (see v14.76).
