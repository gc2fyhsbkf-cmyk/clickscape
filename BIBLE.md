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
  - Checked 20 Dec (Daniel kept it): Gem Rock Lv 60 P30 = 42.9 XP per work, Gold Rock Lv 80 P12 = 43.9. Gem shows more XP per rock only because a rock takes 16 work against 12; any gap per hour comes from the tool tier. Do not change the item card for this.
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

- v14.80 bug fix: a later pass gave Pastry, Pies, Stock and Stews a star (3 and 4) and the star pass set their work to 2,688 to 13,824. Their star is now locked at 0, so the work is the table above.

### Level tables (v14.75)
- **Every level table is scaled by one factor, never reshaped** (Daniel: cutting the top makes it plateau; the curve must feel the same, only smaller). v14.75: ×0.363979, so level 99 at ★0 = 1.7M XP (was 4.67M). Saves keep level and progress (flag `xpfix75`). On Daniel's save the crew-only hours to 99 became: Smithing 16.6, Woodcutting 15.7, Fletching 25.2, Construction 30.7, Mining 46.7, Cooking 45.8 (from 45 to 128 before).
- v14.80: each combat table (Attack, Strength, Defence, Health, Ranged, Magic) scaled by its own single factor so level 99 = 1.7M XP, the same as a skill (they were 5.5x to 11x bigger). Shape unchanged. Daniel's save: Attack 47→61, Ranged 43→60, Defence 45→57, Magic 16→31, Health 46→60 (beta: no save handling).
- Training camp (v14.80): train yourself counts as 1 trainer and costs no items; a booked session counts as 1.5 per trainer (it costs weapons and shields and the yard is upgradable). A starting crew of 2 gives 3x the XP of training yourself; both follow your level through the drill table.
- v14.73: every level table (skills and combat) was ×0.8 of v14.68: 25% faster to every level, everywhere, as a literal change in `409-xpdata.js`. Saves keep their level and progress (flag `xpfix73`). Estimated hours to 99 at ★0 with 10 workers and the tier tools (best recipe, no material gathering): farming 5.8, most skills 9.6 to 12.6 (median 10.7). Daniel's real save will be the real test.

### Health display (v14.69)
- Health, damage, max hit, heals, damage per second and damage taken show ×10 (display only; `hpD()` in `005-game.js`). A Salmon reads "Heals 90", a level-10 Health player has 100 HP. Never show the raw number to the player.

### Compact screens (v14.68 to v14.69)
- Text-heavy panels get trimmed rather than stacked: one-line summaries, icons with numbers, chips in a row. Missing materials on a crafting card are one row of chips ("Get Copper Ore › Mining"). The tool belt is small tiles with no "empty" label. The jewellery note is one line.

### No XP bonus text (v14.73)
- Text that promised XP from pets, collection log pages, achievements, the bestiary, the wardrobe, mastery medals, prestige stars, set bonuses and the beginner boost was rewritten to the effects that still exist (speed, damage, luck, sell prices). Still to decide: catch-and-release fishing (+25% XP was its only point), the Genie (+10% XP for 10 min), the "Quick study" upgrade and the "Grand Tome": each did only XP.

### Item prices (v14.80, fixed)
- **Prices are hard-coded** in `src/422-prices.js` (PRICE, 3,802 items). Nothing works a price out at load any more: `econRevalue` only writes the table, and the prices are read-only so older passes can't move them. To change a price, edit the table, or rerun `tools/prices.py tools/econ_v80.json src/422-prices.js` on purpose.
- How the table was made (Daniel's rules, 19 Dec):
  - Gathered items: work per item x rate(level, star). Rare catches cost more because each one takes more work (a 15% catch costs 1/0.15 of the action).
  - Made items: the inputs + the recipe's own work x rate(level, star). Work is worth more at higher levels.
  - rate = 0.5 x 1.035^(level-1) x 2^star. Copper Ore 3, Bronze Bar 12, Ferrous Ore 24, Ferrous Bar 47, Gold Ore 91, Gold Bar 195, Gold Platebody 2,178, Perfect Gold Plate Armour 100,063, Logs 4, Redwood Logs 214.
  - Items with no recipe (drops, rewards) kept their old price.
  - Above 50,000 a price is compressed (50,000 x (p/50,000)^0.238) so the top of the game is 3B (it was 10^19; the Voidcap Seed was 86B, now 3.0M). Animus values follow prices.
- Quality copies (Fine to Legendary) stay at 1.6x / 3x / 8x / 25x the plain item.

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
- v14.80 fixes: a shed tier only counts when you own its tool or can make it at your level today (no gold shed while Smithing can't make the gold tool). Your own tool behind (the bronze rings: under your crew's tool or under the best tool you own or can make) is an Equip goal with tier 5 + 1.5 per tier behind, +1.5 more when the crew's tool is better. House, feature, equip and request goals were dropped from the board every tick and redrawn (an old validity check knew only gather/make/kill/level/shed): fixed. On Daniel's save the board now reads: Gather 300 Raw Carp, build the Farmstead, equip a Ferrous Hoe.
- On Daniel's save (18 Dec) the board reads: build the Farmstead (never built, its skills average 45), reach Dark Magic 40 (18 under the median), build the Hammer Rack (gold tier is due at Smithing 81).

### Engagement audit (Daniel's save, 18 Dec, 9.9 days, 13.8M XP)
- Used: every skilling crew, tool sheds (all at iron), houses (5 of 8, level 1 to 2), features (6 built), daily objectives, perpetual goals, rival weekly, clue scrolls, two adventure books, bird houses, commissions, prize wheel (trinket set done), Rogue costume, two rings, Dark Magic transmuting.
- Barely: combat (1,049 kills, Moss Giant at most, bronze/iron gear, Magic 16), Farming (crew only, no plots), Carpentry builds (no workbench crew), smelting (no furnace crew).
- Never: Boss Hunter, garrison, linked buildings, quests, raids, bosses, delves, crypt, expeditions, voyages, kitchens, shops, guild, well, academy grounds, ascension (so relics and boons, which come with ascending, never showed).
- Corrections (Daniel): Farming is used through its crews (the manual plots are a separate, unused system); training camp yards are built (attack, defence, ranged) but their XP needs work; the museum takes dig-site artefact sets and is empty in the save; pets are under More → Goals & collections, none owned.
- Daniel's calls (18 Dec): garrison off for now (v14.75: no raids, panel hidden, code kept); Boss Hunter needs a pass; expeditions and the like are mostly not of interest; training camp XP needs work.

### Items (v14.74)
- v14.79 fix: the item deletion also caught farm-plot crops (onion, cabbage, tomato, strawberry, watermelon) and left deleted foods in the combat food list (combat screen error 19 Dec). Crop produce and seeds are now kept (except the axed herbs), and FOODS, CROPS, POTIONS and GE_ITEMS drop deleted items.
- Deleted: the old Herbalist's Rest herbs and their seeds, the old draughts, glyphstones, the cut wind/water/lightning scrolls and every item only a retired recipe made (377 items). Items a save holds are simply removed (no compensation: beta rule).
- Retired recipes (974, `tools/del_acts_v74.json`) are deleted 11 s after load (v14.75). Item prices are worked out at load from the recipes ("prices from effort", `econRevalue`), so deleting earlier moved them; after load nothing live changes (checked against v14.73: 0 recipe, item, monster or tap changes). Tap power never came from the recipe list: it is your tool's tier against the tier of the recipe you're on; a fresh save's Brewing station pointed at a retired recipe, and now moves to the best live one. To do: freeze item prices as literals like XP.
- Camp beds already use pelts (badger, boar, wolf) and village house Bedrooms use camp beds. Fox (Trapping 58), otter (68) and bear (90) pelts and all star pelts have no use; the anchor rule puts fox and otter between iron (46) and gold (84), so they need a home outside armour.
- Sleepless Demons (Goblin 28, Hobgoblin 60, Knight 126, Dragon 135) are live monsters in the Badlands. v14.83 (Daniel): their drops are rare valuables to sell, at their designed prices: Ancient Emblem 500k, Totem 1M, Statuette 3M, Relic 16M (Ether 30, every kill).
- v14.83 price rule: drops and rewards with a designed price up to 100M keep it in the fixed table (731 boss and rare drops had been squeezed by the compression).
- **Gem dust in Brewing (v14.83):** tier 2 slayer oils and lacquers take 1 Emerald Dust, tier 3 take 1 Ruby Dust. Grinding emeralds moved from Brewing 45 to 30 (XP 96.5 → 59.6, scaled by the curve) so it comes before the first tier 2 oil (31). Diamond Dust stays in the Runed Staff, Ruby Dust also in the Healing Salve. Sapphire Dust has no use yet.

### Game rules locked in
- **The game is in beta: no work to protect existing saves.** Don't develop or test against old saves, don't write save migrations or "keep your progress" conversions, and never compensate a save for a change (no coins for deleted items, no refunds). Delete and change freely; an old save that breaks is reset by the player. (Daniel, 19 Dec)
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
- **Art still needed:**
  - Golden Riddle Box (`art/i/golden_riddle_box.webp`): the Elite riddle box in gold.
  - Fox, Otter and Bear Camp Beds (`camp_bed_4`, `camp_bed_5`, `camp_bed_6`): the camp bed with that pelt as the blanket.
  - Mysterious Pickaxe, Mysterious Rod, Mysterious Hatchet (`art/i/mysterious_pickaxe.webp`, `mysterious_rod`, `mysterious_hatchet`): the gold tool shapes with a strange checkerboard pattern on the metal (on the rod, on the handle). They show the Gold tool art until then.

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
- **v14.84: the cut content is deleted, not hidden** (Daniel, 23 Dec: "remove old content"). Gone from the code: the Delve module; Fight Caves, Inferno, the Gauntlet, Barbarian waves and the raid run code; Void armour, Pest Control and Tombs of Amascut; Theatre of Blood; Chambers of Xeric; Barrows (brothers, sets, set effects, chest); Echo raids; the investment fund; the Activities tab; raid trophies, raid diary tasks, raid bounties and raid achievements. Gone from the game at start-up: the 76 cut monsters and about 206 of their items. No coins for owned copies (beta rule; the old "sold for coins" code is deleted too). The Nightmare boss stays. Strength and Health share Attack's XP table, stored once.
- v14.85: also deleted from the code: guild shares, the old house-room screen and wishing well (`viewHouse`, `room()`, `HOUSE`, `WELL`), Sailing (Harbour, voyages, the ship, the fleet). Fix: v14.84's deletion list caught every boss unique (`bu_*`); only the Divine War bosses' are deleted now. The deleted-item list is checked against a snapshot: 168 items, all from cut content.
- v14.86: also deleted from the code: Supply Runs (and their menu tile, guide step and offline tile); the riddle boxes' borrowed uniques (third age, trims, berets: the item definitions and the reward lists); 61 cut item definitions (Divine War gear and shards, Barrows staves, Chambers and Theatre uniques...); the raid pets (Olmlet, Lil' Zik, Tombs and Crystal pets); the faction / contract and house-room stub modules and the leftover contract wrappers and menu entries.
- v14.87 (Daniel 23 Dec): the garrison, combat expeditions, linked buildings and reclaim plots are deleted from the code too. Also deleted: the old-save id migration (`004a-idmig`, `savefix`) and the periodic star work pass (`starxp`).
- Kept: the God Wars area's ordinary monsters; the Nightmare.

### Taps on iPhone (v14.90)
- Only `#view` scrolls (the page itself never does). `scrollIntoView` is replaced (426-touchfix.js) so it scrolls the box the element sits in, and the page is snapped back to the top if anything moves it: when the page moved on iOS, everything drew higher than its tap area, so "Chop" hit the goal tracker and the back and switch buttons missed.
- A redraw never replaces the screen while a finger is down; it waits until the finger lifts (and runs after the tap's own handler). Making things redraws the skill page every few seconds, which swallowed taps.

### Fixed numbers (v14.87)
- **Every live number is a literal** in `src/425-freeze.js` (FRZ_A recipes: work, XP, level, star level, inputs, outputs, retired; FRZ_I gear stats and requirements; FRZ_M monster stats and drop tables), made once by `tools/freeze.js` from a full start-up (30 s, after every pass). It is applied at the end of loading and again at 20 s, and recipes and drop tables are locked, so deleting code or content can never move a number. Prices are the same idea in `422-prices.js`.
- Recipes that are not in the table are deleted at load (this replaced the 11 s sweep and its 974-id list). A station pointed at one moves to the best recipe it can do.
- v14.88: the recipe table stores inputs and outputs as "id:n,id" text (370 KB, was 400 KB). Deleted: the bind/work-recipe XP pass (`workxp`), whose numbers are in the table.
- v14.89: thieving loot tables and bonus drops (seeds and the like) are in the table too (FRZ_T), and locked. The combat XP tables are stored as float64 in base64 (the same numbers exactly, 215 KB instead of 500 KB for the file).
- v14.89 deleted: the old house estate (Forge hall, Larder, Library...), its save migration, the house-room achievements, the Contractor title, the contract journal step and records row, and help and settings text about raids, Barrows, God Wars generals, the house, the wishing well and guild investments. The Eternal estate perk now says what it keeps (training grounds).
- To change a number: edit the table, or rerun `node tools/freeze.js src/425-freeze.js` on purpose (with 425 left out of the build).
- Checks after any deletion: the snapshot diff (recipes, items, monsters, worker rates, plus combat max hit, hit chance, weapon speed, level-from-XP, worker caps and proficiency) must be identical. A module can't be judged dead from the snapshot alone: the combat XP, style balance and pace modules change behaviour the snapshot doesn't cover, so they stay.

### Not Daniel's systems: remove, never raise again (decided 18 Dec 2026)
Code from earlier builds that Daniel never asked for, never saw, or doesn't use. Delete it and its XP effects; don't bring it up as a feature again.
- **Faction reputation / Contracts.** Code deleted in v14.69 (`047-ext41.js` is a stub that keeps the boot chain). Its 5 faction wardrobe items no longer exist.
- **House rooms** (the "House" screen with gather/make/combat rooms). Code deleted in v14.69.
- **The speedrun challenge's XP bonus.** Removed. (The Challenges screen itself stays: it's where the Home screen's Daily objectives card goes.)
- **Past-life memory** (bonus XP after ascending until half your old level). Remove.
- **Mentor specialists, codex sets, the Devourer ally.** No screen and no XP effect since v14.68. The code is left in place because it shares modules with live features (crew specialists, Collections, gamebook codex); it's about 1% of the code, so deleting it gains no load time. Delete it only when those modules are touched for another reason.
- **XP multipliers of any kind.** XP per action is a fixed number and is exactly what the player gets. No bonus, buff, upgrade, perk, ally, room or collection may multiply XP. Upgrades make things faster (taps, crew, tools), never more XP per action.

### Kept, but with no XP effect
- **Camp beds** (Woodworking): for the **Training camp**, one bed used per trainer hired. v14.83 (Daniel 22 Dec):

  | Bed | Woodworking | Inputs | Work | XP |
  |---|---|---|---|---|
  | Wooden | 12 | Logs + 2 Badger Pelt | 64 | 311 |
  | Elm | 47 | Elm Logs + 2 Boar Hide | 112 | 1,749 |
  | Fox (new) | 58 | Cedar Logs + 2 Fox Pelt | 120 | 2,631 |
  | Otter (new) | 70 | Ironwood Logs + 2 Otter Pelt | 128 | 3,694 |
  | Ironwood | 81 | Ironwood Logs + Wolf Pelt + 2 Wool | 135 | 4,835 |
  | Bear (new) | 90 | Redwood Logs + 2 Bear Pelt | 150 | 6,431 |

  - **The yard's metal sets the bed:** bronze yard, any bed; ferrous yard, Woodworking 46+ (Elm, Fox, Otter, Ironwood, Bear); gold yard and up, 80+ (Ironwood, Bear). A hire uses the lowest bed that is good enough. The new beds show the Elm / Ironwood bed art until they have their own.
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
  - v14.82 done: **Mysterious Pickaxe / Rod / Hatchet**, 1 in 1,000 Elite and 1 in 4,000 Hard boxes, one of the three at random, worth 3B each. The best ★0 tool: work bonus x1.4375 (Gold x1.375, ★1 Steel x1.5), needs no level, no tool shed makes or uses one. Pet and cosmetics still to do (need art).
  - v14.83 done, rolled once per box after the normal loot:

    | | Easy | Medium | Hard | Elite |
    |---|---|---|---|---|
    | Coin pot | 1/200 (10k) | 1/150 (30k) | 1/100 (100k) | 1/60 (300k) |
    | Research Notes crate | 1/250 (1) | 1/200 (2) | 1/150 (3) | 1/80 (5) |
    | Golden Riddle Box | - | 1/2,000 | 1/800 | 1/300 |
    | Mysterious tool | - | - | 1/4,000 | 1/1,000 |

    The Golden Riddle Box (worth 1M, Elite riddle box art until it has its own) opens into 5 Elite rewards, each of which rolls the jackpot table again.
- **Totems (v14.82):** carved in Woodworking from 2 planks of their wood (were 1 log); same level, work and XP as before. Every house build step needs 1 totem per 10 planks, of the same wood as its planks (90 Planks → 9 Wooden Totems). Dark Magic still melts them. Price = 2.6x the plank.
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
  | House trophies (Heartstone geode, Forged heartstone, one raw + one finished per house, needed for the last step of a tier) | v14.80: 3x the work (about 67 min of a starting crew for the Heartstone geode), and a tap there is a plain tap (other recipes scale a tap with the recipe's work, which let two taps finish a trophy) | |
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

## v14.91 small fixes
- Skill header: XP numbers shortened (22.4k / 36.4k), stat row drops "~" and "to 99" so it fits one line on a phone.
- House trophy recipes (hx_g_/hx_f_) show "House trophy" instead of "Lv 1" on the map label, recipe card and craft pane.
- Sapphire Dust cut: its grind was Lv 29 but tier 1 oils are Lv 1-27 and nothing else used it. Recipe retired, item deleted, removed from FRZ_A/PRICE/XPD.

## Boss Hunter prototype (v14.92)
- Combat menu has a 4th card, **Boss Hunter** (`src/427-bosshunt.js`). Only the Stone Warden so far; Swamp Hag, Twin Drakes, Storm Caller and Hollow King to follow once Daniel has tried it.
- The fight is a full-screen overlay. Controls: Attack (tap, 0.55 s; every 3rd hit in a row x1.5), Block (hold: 70% less from yellow, 20% less from red; pressed within the last 0.3 s of a yellow attack = perfect block: no damage, 1 s stun, +20 energy), Dodge (0.5 s immune, 3 s cooldown), 2 abilities, Ultimate at 100 energy (Earthbreaker: 8 sure max hits, cracks Stone Skin), Eat (packed food, 5 s cooldown). Enrage at 3:00 (attacks twice as often, 20% faster telegraphs).
- Stone Warden phases: 1 (100-60%) Swing/Slam; 2 (60-25%) Stone Skin (boss takes 10%) cracked by a perfect block or the Ultimate, re-forms 12 s later, adds the red Sweep; 3 (<25%) faster, adds Quake (red, then a quick Swing).
- Abilities unlock by level: Power Strike (Attack 1), Shield Bash (Defence 1), Sunder (Attack 40), Second Wind (Defence 40). Daniel wants more later, perhaps craftable.
- Fixed tier numbers: Normal hp 650, def 40, mh 9, 2,500 Boss Hunter XP; Hard 1,600 / 90 / 14 / 6,000; Nightmare 3,200 / 160 / 22 / 12,000.
- Drops are one roll per kill: Common / Uncommon 22% / Rare / Ultra (Normal 7% / 1%, Hard 10% / 2%, Nightmare 14% / 4%). Common and uncommon amounts x2 Hard, x4 Nightmare. Each boss's table is designed on its own; not every boss needs rare or ultra.
- Test (bot play on Daniel's save, Normal): good play won in 76 s; block-only play won in 140 s; attack-only lost.
- Death costs only the food eaten. The old Boss arena is untouched for now.

## Ascend prompts (v14.93)
- At a skill's cap, the skill page shows a purple **Ascend <skill>** strip above the area tabs (`428-ascui.js`); tapping it opens the existing ascend popup (cost, rewards, what resets).
- The Skills grid shows one purple "ASCEND" tag on the card's top edge. The two swirl icons (287's `.sc-asc` and the spinning `.sc-ready` swirl) are gone.

## Proficiency level-up flash (v14.94)
- On a proficiency level-up, 247's live updater rewrote the perk line as raw text, and 412's chip pass only ran at the next render, so the raw sentence showed for a few frames. 247 now calls `cpPerks()` straight after the rewrite (same frame, nothing painted in between).
- The XP chip's skill icon is now the `gi gi-sk-<skill>` sprite instead of a fresh `<img>`, so it doesn't vanish when the card is rebuilt on iPhone.

## Boss Hunter rework (v14.95)
- **Attack is a rhythm:** the Attack bar fills in 0.6 s. Tapping within 0.22 s of it filling is a perfect hit (can't miss, +8 energy); 3 perfect hits in a row land a heavy blow (x1.6). Tapping before it fills empties it ("Too early"), so spamming does almost nothing.
- **Telegraphs:** a big BLOCK / DODGE sign over the boss (turns to "BLOCK NOW" / "DODGE NOW" in the window), an impact bar under the boss with the perfect window shown in white at its end, the ring, a coloured screen edge, the matching button pulsing, and the boss rearing back as it winds up.
- **Counter window:** a perfect block stuns the boss for 1.6 s and lights up the abilities; the next ability used then gets its counter bonus.
- **Loadout:** 3 abilities from 8, plus 1 Ultimate from 3, unlocked by level. Abilities: Power Strike (Atk 1), Shield Bash (Def 1), Second Wind (Health 20), Sunder (Atk 30), Rend (Str 30), Riposte (Def 45), Shatter (Atk 50), Adrenaline (Health 50). Ultimates: Earthbreaker (Atk 1), Bulwark (Def 50), Berserk (Str 50). Stone Skin cracks on a perfect block, Shatter used in a counter, or Earthbreaker; Rend's bleed ignores it.
- **Normal is easier:** hp 420, def 35, max hit 7, telegraphs x1.3 longer, gaps x1.25. Hard 1,400 / 90 / 14 (x1.0); Nightmare 3,000 / 160 / 22 (x0.85). XP 2,500 / 6,000 / 12,000.
- Bot test on Daniel's save, Normal: perfect play 42 s, holding Block with slow attacks 153 s (2 food), spamming Attack 2 damage in 230 s.
- **Combat menu fits the screen:** the four cards share the space between the top bar and the nav (`bhFitHub`, main's bottom padding set to the nav while the menu shows). No scrolling.
- Once Boss Hunter is complete, the old Boss arena is deleted (Daniel, 27 Dec).

## Bird house run uses Woodworking bird houses (v14.96)
- The Trapping bird house run (`019-ext13.js`, BIRDHOUSES) now takes 4 crafted Bird Houses (Wooden to Redwood, `bird_house_1`-`7`) + 40 seeds, instead of 4 raw logs. Trapping levels and XP unchanged (5/14/24/34/49/74/89). It picks the best tier you hold 4 of.
- Facts checked 27 Dec (don't re-flag these as unused): Totems are in every house build step (423, 1 per 10 planks, same wood). Riddle Key opens riddle boxes. Alchemical Stone is Dark Animus fodder. Crushed Nest has been gone since 304 (drops turn into bird nests). Sleepless Demon drops are sell valuables (v14.83). Camp beds 4-6 use fox, otter and bear pelts directly.

## Unlock levels at every ascension (v14.97, `429-aclevels.js`)
- **Rule (all non-combat skills):** at AC r a skill's content is its AC0 content plus one block per star 1..r that adds content. The newest block's median unlock lands on **80**; everything older spreads evenly below it in order (virtual gap 34 levels per tier, then squeezed linearly into 1-80). Recipes keep their place around their block's median (newest block: up to 99 above, at most half a gap below). AC0 is identity: nothing at AC0 moved (snapshot: every recipe, worker rate and combat value identical; only 24 star-locked recipes now show the LOCK level instead of an old leftover value).
- Examples. Smithing bars: AC0 Bronze 1, Ferrous 48, Gold 84 · AC1 1/34/59, Steel 80 · AC3 1/22/37/50, Blue Steel 63, Ancient 74 · AC7 Ferrous 14 ... Shadow 70 · AC17 every older tier within 1-36. Mining AC1: Ferrous 32, Gold 56, Diamond 67, Marble Quarry 80. Woodcutting AC1: Redwood 63, Pine 80.
- Fixes the star tiers that unlocked above 99 (Void Rock 104 up to Primordial Tree 479): every tier now opens at its AC.
- Tool/gear requirements of the current AC's tier follow the same map; older tiers' tools already need level 1.
- Another system's LOCK on a recipe (e.g. gem-dust oil variants) still wins.
- **Star XP scales re-derived (409 XPD_STAR):** time to 99 at AC k = AC0 time / 1.05^k for every skill (AC1 0.95, AC3 0.86, AC6 0.75, AC9 0.64, AC12 0.56, AC17 0.44), measured with the best recipe at each level (XP per unit of work), the AC's tools, the new unlock levels. Verified through the game's own level tables. Saves past AC0 keep level and progress (flag `xpfix97`, scales S.xp by new/old).
- **Why AC1 still feels fast (Daniel, 27 Dec):** proficiency carries over. On Daniel's (older) save, Copper x4.3, Tin x5.8 XP; AC1 Mining 1 to 60 takes 1.07 h with it, 1.92 h without (same workers). The rule above is measured without proficiency, as it must not depend on a player's state. Open decision for Daniel.

## Proficiency per AC (v14.98, Daniel 28 Dec)
- **Ascending a skill wipes that skill's proficiency** (`aclProfWipe` in 429, wraps skAscend), so every AC run climbs like AC0 and the star pace (1/1.05^k) holds in play, not only on paper. One-time wipe for skills already past AC0 (flag `profwipe98`).
- **Cap: 100 + 20 per AC** of the skill (was +10) + 10 per Transcendence (247 profMax).
- **Gain: x(1 + 0.1 per AC)** on top of the catch-up (x1 to x5 for resources below your level) and Research Notes (x2).
- The catch-up now measures the gap from the resource's level at this AC, not its AC0 level (400-stocktidy).

## Ascension pacing pass (v14.99, Daniel 28 Dec "what about pacing at ascensions")
- **Found:** (1) star content had XP for its old overlay level, so the new top tier at an AC was usually worse XP per work than old content (Farming x0.07, Thieving x0.11, Woodcutting x0.21: Pine 9.1 vs Redwood 42.9); progress came only from tools. (2) Dark Magic's burns were left out of the unlock rule and the pace pass (star burns up to 1.98 trillion XP; 99.6% off the curve). (3) The pace model read tool reqs from a stale cache (AC_TIERS t.req); it now reads the live ITEMS req like the game.
- **Rule for star-recipe XP (`430-acxp.js`, ACL_XP, 898 fixed literals generated once):** XP per unit of work = the skill's own AC0 curve at the recipe's place in the full ladder (V = 80 + 34 per tier + offset); past 99 each tier is **x1.35** the one before. Locked like the freeze, re-applied after frzApply and after the ladder filler rebuilds. AC0 recipes untouched (snapshot: only star recipes' XP changed).
- Why x1.35, not AC0's Ferrous to Gold x2.3: at high AC the tiers are ~4.6 levels apart, and x2.3 per tier outgrows the level table (x1.55 per 4.6 levels), so AC17 spent 75% of the run reaching level 26. With x1.35 every AC has about AC0's shape (time to 51 / 76 / 91: AC0 17/60/85, AC1 18/55/80, AC7 13/54/80, AC13 24/66/85, AC17 38/75/89 for Mining).
- **Star scales (409 XPD_STAR) re-derived** on top: time to 99 = AC0 / 1.05^k for all 14 skills, 0.00% off (hours with Daniel's workers, AC tools, no proficiency: Mining 8.3 / 7.9 / 7.1 (AC3) / 5.9 (AC7) / 3.6 (AC17); Smithing 18.8 to 8.2; Dark Magic 28.8 to 12.5).
- Newest tier is now the best XP per work at every AC (x1.14 to x1.54 over the best older recipe; Dark Magic AC1-2 x0.96/0.85 because its AC0 filler "pad" recipes are strong).
- Saves past AC0 keep level and progress (flag `xpfix99`, from the v14.98 scales).

## Hides, cloths and Effigies (v15.00, `431-hides.js`)
- Ranged / magic armour leather and cloth by tier: Ferrous Hare-lined Leather / Fur-trimmed Wool; Gold Wolfhide / Wolf-lined Cloth; **Steel Foxhide / Fox-lined Cloth; Blue Steel Otterhide / Otter-lined Cloth; Ancient Bearhide / Bear-lined Cloth** (swapped in for Hardened Leather, Silk Bolt, Green/Blue Dragonhide, Blessed/Sacred Silk; same quantities). Locked like the freeze.
- Wolf Pelt and Otter Pelt Crafting recipe names were swapped; fixed.
- **Effigies** (Crafting, Materials tab): Badger 10, Fox 58, Otter 68, Wolf 80, Bear 90; 2 pelts + 1 Wool Bolt; price = 1.25 x inputs (80 / 178 / 1,098 / 488 / 4,383), which is also their Dark Animus melt value. Art borrows the pelt's until they have their own.
- Now unused (Daniel to decide, 29 Dec): Hardened Leather, Green and Blue Dragonhide (pasture dragon roosts), Blessed and Sacred Silk. Silk Bolt is still used by the silk upgrades.
- Star pelts: the yards stop at Primal (★7) and star pelts are Trapping ★11-17, so they can't be yard beds. Bedrooms only use Camp Beds 1-3. Placement open (Daniel).

## Dark Magic crash fix (v15.01, Daniel's iPhone 30 Dec: RangeError in dmWork / alFit / alSrcRate)
- alFit and alSrcRate read every recipe's xp and work; a burn's work (dmWork) reads alSrcRate, which re-entered alFit before its cache was set: endless recursion. Both now skip fire recipes before touching xp/work, alFit has a re-entry guard, and AL_SRC is set before it is filled. Tested: 404 fuels, 0 errors (v15.00 hangs on the same test).
- v15.02 (31 Dec, second report from the Welcome back screen): another route through dmWork (a burn's work reads the fuel's value; a value can read a burn's work). dmWork now has a re-entry guard (returns 5 while busy). Forced-cycle test with a drop-only fuel: v15.01 overflows, v15.02 fine.

## Boss Hunter combo and abilities (v15.03, Daniel 31 Dec)
- **Combo blips:** +1 for an Attack tap within 0.6 s of the bar filling (BH_RHYTHM), a perfect block, or a dodge. Each blip = +15% attack damage, kept until the combo breaks. **Breaks:** tapping Attack while the bar fills, or taking a hit you could have blocked or dodged (unblocked, or blocking a red). A normal block of a yellow, or a late tap, neither adds nor breaks.
- **Blips per style** (melee = Attack, ranged = Ranged, magic = Magic, by weapon class): 3, +1 at that skill 80, +1 for a 4h+ Training camp session in that style's skill (melee: Attack or Strength).
- **Abilities (3 slots, any mix; categories shown by a coloured corner):** Offensive: Crushing Blow / Lined Shot / Spark Lance (style 1, +80%, 8s); Whirling Edge / Threaded Arrow / Forked Storm (style 40, +150% then +50% per blip spent, 15s); Finishing Blow (Rare or Ultra boss drop, +300% below 25%, 20s). Defensive: Brace (Defence 20), Second Skin (3 camp sessions started), Sidestep (1 adventure ending). Buffs: Quickened Pulse (style 30), War Song (style 60), Clear Mind (4 adventure endings). Debuffs: Tangle (style 20), Sap Strength (Defence 40), Crack Armour (10 camp sessions started). "Attack power" = average hit x combo x War Song.
- **Ultimates per style, at that style's skill 50:** Earthbreaker (melee, 8 sure max hits), Hailstorm (ranged, 12 hits of 60%, boss loses 2s), Skyfire (magic, 6x max hit, 2s stun). All crack Stone Skin.
- Counter window (perfect block, 1.6s): abilities 50% stronger (damage or duration); an attack ability then cracks Stone Skin.
- Names are original (Daniel: the first set borrowed RuneScape's). Old abilities removed.
- Bot test, Normal, Daniel's save: good play 44s (combo 2.93/3 on average); sloppy play 84s (2.95/3); spamming 0 damage in 230s.

## Art plan and future content art (31 Dec)
- `ART_PLAN.md` holds the prioritized art list for the Higgsfield trial (P1 needed now, P2 Boss Hunter, P3 field: tier tool sheds, workers holding the equipped tier's tool, better action animation, P4 adventure ink drawings, P5 monster variants, P6 future content: armour sets, weapons, cosmetics, pets, P7 UI, P8 redo).
- Art made for things not in the game yet goes in `art/future/<kind>/` and is listed here under "Future content art" with what it is for. It is not wired in until the feature is built.

## v15.04 — first Higgsfield art in game (31 Dec)
- Own icons: golden_riddle_box (casket series style), mysterious_pickaxe (ART_OWN set in 423; Rod/Hatchet still borrow gold art), effigy_fox (HD_ART_OWN in 431; other Effigies still use their pelt).
- Pipeline: `python3 /home/claude/hf/proc.py <png> art/i/<id>.webp` (trims alpha >40, 5% margin, 128px). Haze in a model's alpha can shrink the crop: clamp alpha <40 to 0 first.
- Armour-on-character test (nano_banana_3 edit on art/p/base): body comes back pixel-identical, so a helmet can be cut out as a layer (`/home/claude/hf/layer.py`). Snug helmets let base hair show; plan = one bald base head for use under helmets.
- Attack clip test (seedance_2_5, 480p draft is the only free video size on the trial; 720p refused): start = end frame gives a clean loop, style holds, but the sword can drop out mid-swing. Fix by prompting the grip or using Kling.

## v15.05 — P1 art pass (31 Dec)
- 432-hfart.js (last before 398): HF_ART list gives 53 items their own art/i icon (overrides earlier `as` aliases). Add new ids there.
- Done: Mysterious Rod/Hatchet, Fox/Otter/Bear camp beds, all 5 Effigies, Stone dust, Riddle Box, seed pouches II–VII (colours follow herbs: green, teal, blue, purple, gold, crimson, silver), herbs VI–VII, all 9 meals, Pastry, Stock, Daily Chest, Caravan Horn, 7 trinkets, 7 enchanting scrolls (gem-coloured seals), Shadow Ore, Gold Steel Band, Eternal Arcane Logs, Mending brew II–V.
- Trial limit: 2 generations at a time across all models. About 25 s each.
- Not done (feature not built yet): star-pelt beds, Stone Warden unique, riddle pet set.
- Placeholder audit: 163 items that monsters can drop still use the old vector icons. Some carry RuneScape names (zulrahs_scales, voidwaker, inquisitors_*, dragon_hunter_lance, tyrannical/treasonous ring, ring_of_the_gods, seers/archers/warrior ring, eldritch_nightmare_staff): rename before giving them art.

## v15.06 — RuneScape sweep + placeholder art (31 Dec)
- 433-names.js: display-name renames (ids untouched). Items: Dark Bow→Duskstring Bow, Battlestaff→Warstaff (Fire/Smoke too), Staff of Fire→Flame Staff, the four Jars (Burrow Soil, Desert Grit, Bog Water, Rot), Holy Elixir→Sanctified Draught, Spectral/Seraphic Sigil→Phantom/Seraph Seal, Smouldering Stone→Cinderheart Stone, Frozen Key→Rime Key, Hydra Talon/Hide, Basilisk Mandible, Demonic/Serpenta's Faceplate, Azure/Arcane Fang, Burrower Pelt, Black Wyrm King's Trophy, Old-world Badge/Idol/Figurine/Reliquary, Broken Nest, Grand Battle Brew, Greater Accuracy/Defence Potion, Marksman Potion, Wyrmbone Necklace, Riveted Jerkin/Leggings, Hallow Masks, Apprentice Hat/Robe/Skirt, Pendant of Might/Precision/Sorcery, Band of Stamina, Forgeheart Mantle (was the broken "The's Mantle"), Hive-tempered Chainbody (was "(KQ)"), Drakehide Jerkin/Leggings/Bracers sets, Leather Cap/Jerkin/Leggings/Bracers. Thieving ladder: Townsfolk, Bakery Cart, Field Hand, Cloth Cart, Seed Merchant, Watchman, Silversmith's Table, Banner Knight, Templar, Jeweller's Table, Champion, Sylvan Ranger/Lord, Obsidian Smith. Monsters: Mossback Giant, Onyx Demon.
- Pairs are also pushed into SKN_RULES so logs/tooltips clean on display. Runs after 279-renames (its 0 ms timer and wrappers).
- LESSON: modules share one global scope. 433 first used `rnApply`, which silently replaced 279's function of the same name. Always prefix new top-level names.
- Art: 3x3 sheets (seedream, 2k) give 9 icons per job. Tools in /home/claude/hf: sh.sh (download+debg+slice per sheets/plan.txt), slice.py, debg.py (edge flood + flat pale holes), install.py (p1/*.png → art/i + HF_ART), plan3.py (tier sheets).
- 280 items now have own icons (HF_ART). Trial 5-hour limit is shared across all free image models.
- v15.07: all reachable items now have own icons (552 in HF_ART; audit = items craftable, droppable or in bank whose itemIcon lacks art/ → 0).
- Tier looks used: Shadow smoky grey-violet, Gold Steel steel+gold trim, Voidforged purple nebula, Ascended pearly opal, Exalted steel-blue+silver wings, Divine gold+halo star, Eternal green+gold knotwork, Godforged molten cracked red, Starmetal blue starfield, Voidsteel violet-black, Primordial mossy bronze-stone+green spirals. Named sets = tiers: Nullstone=Voidforged, Haloguard=Ascended, Bastion=Exalted, Aegisite=Divine, Everwall=Eternal, Titanite=Godforged, Lunarite=Starmetal, Abyssguard=Voidsteel, Worldstone=Primordial.
- gt_needle = Crafting Box, gt_pestle = Bowl, gt_symbol = Moonflame Brooch; these three use a wood ladder (Arcane, Mystical, Ascended, Ascended II, Exalted, Exalted II...), not the metal tiers.
- Sheet gotchas: some come back opaque white or gradient (debg handles), some with 10 drawings (reslice.py with '-' to skip); slice.py uses reading order when blob count = item count.

## v15.08 — Boss Hunter art (31 Dec)
- 434-bhart.js: ability/ultimate icons are art/ui/bh_<key>.webp (strike/split per style: bh_strike_melee etc., ults bh_ult_<style>). `ic` is a getter returning <img>; old glyph kept as A.glyph.
- Stone Warden: arena art/bk/bh_warden.webp; phase art art/m/bh_warden_p2/p3.webp (edit model on massive_golem, fitted to the same bbox) swapped by a bhPhase wrapper with a flash.
- Future boss art filed: art/future/boss/{swamp_hag,storm_caller,hollow_king,drake_ember,drake_frost}.webp (469x491 like art/m), arenas art/future/arena/{bog,storm}.webp.
- Trial: daily session ~88% used 31 Dec 21:00; resets 18:08 UTC 1 Jan. 150 trial credits unused (Nano Banana Pro 2k = 2 credits/image ≈ 75 sheets).

## v15.09 — Boss fight UI pass + painted Woodworking room (31 Dec)
- 435-bhui.js: fight screen restyle. Painted emblems art/ui/bhui_{block,attack,dodge}.webp on Block/Attack/Dodge; forged-metal plates (inset bevel + coloured rim per action), framed bars, framed ability slots; Attack charge is a subtle rising glow with a bright edge.
- 436-fieldpaint.js FIELD_PAINT: painted rooms. Daniel's rule: room features must be painted INTO the scene (edit model, same camera/light/perspective), never a floating overlay. ROOMS[sk].bg is a getter → bg / bg_f1 / bg_f2 / bg_f3 by feature level (1/3/5). Tool cabinet = shed1..4 (tiers 0-3) + shed_t4..t17, every tier drawn by Higgsfield (sheet of 9 from a reference cabinet + tier strip), cut with /home/claude/hf/cabcut.py (480 wide + baked contact shadow). Worker w1/w2 = 2-frame overlay (frame 2 by edit model, aligned by feet).
- Tool tier order: 0 Bronze, 1 Ferrous, 2 Steel, 3 Blue Steel, 4 Ancient, 5 Volcanic, 6 Shadow, 7 Demonic, 8 Gold Steel, 9 Voidforged, 10 Ascended, 11 Exalted, 12 Divine, 13 Eternal, 14 Godforged, 15 Starmetal, 16 Voidsteel, 17 Primordial.
- Done: fletching (art/f/fletch2, "bench") and crafting (craft2 bg_f1-3 painted Flax Loft replaces the pasted feat overlay; worker moved to x34). Next: alchemy/dark magic, carpentry, spellcraft, smithing; plus banked room upgrades for future features in art/future/field/<skill>/.

## v15.11 — Layered rooms (31 Dec, after Daniel: "stop placing things over background art")
- Rule: a room is a clean PLATE plus LAYERS. Every object is painted by the edit model INTO the plate (same camera, light, perspective, real contact shadow), then lifted out with /home/claude/hf/extract.py (colour-matches the edit to the plate outside the zone, keeps changed pixels + shadow, feathered zone edges). Layers are full-frame (box 0,0,100,100), stacked back to front: cabinet → feature → worker. Zones never let one object sit on another; where a nearer object overlaps a further one (bench in front of cabinet base), only the nearer object's hard pixels are used there, never its soft shadow.
- Cabinet tiers: paint tier once into the plate, then 17 material-only edits of THAT image (shape/position never jump). Worker: painted into the plate, frame 2 = arms-only edit; both frames share one alpha (union) so nothing flickers.
- fletching done: art/f/fletch2/{plate,cab_t0-17,feat1-3,wk1,wk2}.webp (24 files, 1.8 MB). Crafting is back on its old SCENE3 set until it's redone the same way (next).

## v15.12 (31 Dec) Crafting layered room
- Crafting rebuilt the layered way: art/f/craft3/{plate, cab_t0-17, feat1-3, wk1, wk2}.webp (2.6 MB). Old pasted SCENE3 crafting entry removed; craft2 deleted.
- Flax Loft: 1 drying rack, 2 + spinning wheel and wool basket, 3 + loom and linen. Cabinet = crafter's thread cabinet, 18 painted materials. Crafter frame 2 lifts a stitch.
- PIPELINE FIX: edit-model outputs are 2528x1696 (not exactly 3:2) and each generation stretches ~0.8% horizontally. ALWAYS run hf/align.py (ECC affine) on every edit before extract.py. Save layers with RGB zeroed under alpha 0 (no webp exact) to avoid block artefacts and bloat.
- Tier swaps: keep tier 0's layer alpha, replace only the consensus cabinet silhouette (changed in >=9 of 17 tiers), so glow effects never leak onto the beams.

## v15.13 (1 Jan) Brewing layered room
- Brewing rebuilt the layered way: art/f/brew3/ (24 files, 1.8 MB). Brewer stirs the cauldron (2 frames). Apothecary cabinet on the right wall, 18 tier materials. Fence's Ledger: 1 writing desk with ledger, 2 + scales, coins and a strongbox under the desk, 3 + coin sack and a crate of bottles (stage 3 = stage 2 desk plus the new floor items, so the desk stays the same size). brew2 deleted.
- hf/roombuild.py builds any room from room.json (featZone single zone; feature pixels over the cabinet kept only where they are solid AND have real texture change, so candle glow etc. never smears over the cabinet). hf/dl.py downloads finished jobs by index.
- Still pasted (SCENE3): cooking only. Worker-only rooms still using pasted workers: smithing, dark magic, spellcraft, carpentry.

## v15.14 (1 Jan) UI tidy
- 437-tidy.js: views outside the page groups (Challenges, World boss, ...) now use the flat page header like the rest of the menu (was a boxed header with the title pushed right). World boss HP bar restyled to the framed red boss bar. Riddle Box "Swap step" cost no longer wraps over three lines.
- 45 icons had slivers of a neighbouring sheet drawing at their edge (e.g. the Market money bag); cleaned.
- More menu: "! In progress" -> "In progress".
- Proficiency bar label shortened ("P50 Master: 20% extra") and no longer spills past the bar.
- Cooking: the Ration pot panel moved below the kitchen scene (it sat above the skill header).
- Not changed (ask first): combat skill pages still use the older boxed header with a Guide button.
- ART_PLAN P9 detail: weapons bank plan + prompts queued in hf/bank/queue.json.
