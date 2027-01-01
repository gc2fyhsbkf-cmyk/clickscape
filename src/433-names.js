"use strict";
// v15.06 (31 Dec): last sweep of RuneScape names (Daniel: "no RuneScape naming").
// Display names only; ids stay so saves are untouched. Runs after every earlier rename.
const RS2_ITEMS = {
  dark_bow: "Duskstring Bow", battlestaff: "Warstaff", fire_battlestaff: "Fire Warstaff", smoke_battlestaff: "Smoke Warstaff",
  staff_of_fire: "Flame Staff", jar_of_dirt: "Jar of Burrow Soil", jar_of_sand: "Jar of Desert Grit", jar_of_swamp: "Jar of Bog Water",
  jar_of_decay: "Jar of Rot", holy_elixir: "Sanctified Draught", spectral_sigil: "Phantom Seal", seraphic_sigil: "Seraph Seal",
  smouldering_stone: "Cinderheart Stone", frozen_key: "Rime Key", hydra_claw: "Hydra Talon", hydra_leather: "Hydra Hide",
  basilisk_jaw: "Basilisk Mandible", draconic_visage: "Demonic Faceplate", serpentine_visage: "Serpenta's Faceplate",
  tanzanite_fang: "Azure Fang", magic_fang: "Arcane Fang", burrower_skin: "Burrower Pelt", wyrmking_heads: "Black Wyrm King's Trophy",
  ancient_emblem: "Old-world Badge", ancient_totem: "Old-world Idol", ancient_statuette: "Old-world Figurine", ancient_relic: "Old-world Reliquary",
  crushed_nest: "Broken Nest", super_combat: "Grand Battle Brew", super_attack: "Greater Accuracy Potion", super_defence: "Greater Defence Potion",
  ranging_potion: "Marksman Potion", dragonbone_necklace: "Wyrmbone Necklace", studded_body: "Riveted Jerkin", studded_chaps: "Riveted Leggings",
  halloween_mask_red: "Red Hallow Mask", halloween_mask_green: "Green Hallow Mask", halloween_mask_blue: "Blue Hallow Mask",
  wizard_hat: "Apprentice Hat", wizard_robe: "Apprentice Robe", wizard_skirt: "Apprentice Skirt",
  amulet_of_power: "Pendant of Might", amulet_of_accuracy: "Pendant of Precision", amulet_of_magic: "Pendant of Sorcery",
  ring_of_suffering: "Band of Stamina", primeval_cape: "Forgeheart Mantle", dragon_chainbody_hivequeen: "Hive-tempered Chainbody",
  leather_coif: "Leather Cap", leather_body: "Leather Jerkin", leather_chaps: "Leather Leggings", leather_vambraces: "Leather Bracers",
};
for (const c of ["green", "blue", "red", "black"]) {
  const C = c[0].toUpperCase() + c.slice(1);
  RS2_ITEMS[c + "_dragonhide"] = C + " Drakehide";
  RS2_ITEMS[c + "_dhide_body"] = C + " Drakehide Jerkin";
  RS2_ITEMS[c + "_dhide_chaps"] = C + " Drakehide Leggings";
  RS2_ITEMS[c + "_dhide_vambraces"] = C + " Drakehide Bracers";
}
// Phrases replaced wherever they appear (names, descriptions, monsters). Longest first.
const RS2_PHRASES = [
  ["Pickpocket Master Farmer", "Pickpocket Seed Merchant"], ["Pickpocket Elf Lord", "Pickpocket Sylvan Lord"],
  ["Pickpocket Obsidian-Hur", "Pickpocket Obsidian Smith"], ["Pickpocket Man", "Pickpocket Townsfolk"],
  ["Pickpocket Farmer", "Pickpocket Field Hand"], ["Pickpocket Guard", "Pickpocket Watchman"],
  ["Pickpocket Knight", "Pickpocket Banner Knight"], ["Pickpocket Paladin", "Pickpocket Templar"],
  ["Pickpocket Hero", "Pickpocket Champion"], ["Pickpocket Elf", "Pickpocket Sylvan Ranger"],
  ["Cake Stall", "Bakery Cart"], ["Silk Stall", "Cloth Cart"], ["Silver Stall", "Silversmith's Table"], ["Gem Stall", "Jeweller's Table"],
  ["Moss Giant", "Mossback Giant"], ["Black Demon", "Onyx Demon"],
];
function rsNames2Apply() {
  const pairs = [...RS2_PHRASES];
  for (const id in RS2_ITEMS) {
    const it = ITEMS[id]; if (!it) continue;
    if (it.name && it.name !== RS2_ITEMS[id]) pairs.push([it.name, RS2_ITEMS[id]]);
    it.name = RS2_ITEMS[id];
  }
  pairs.sort((a, b) => b[0].length - a[0].length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("\\b(" + pairs.map((p) => esc(p[0])).join("|") + ")(?![\\w'])", "g");
  const map = new Map(pairs);
  if (typeof SKN_RULES !== "undefined" && !rsNames2Apply.pushed) {
    rsNames2Apply.pushed = 1;
    for (const [a, b] of pairs) SKN_RULES.push([new RegExp("(?<![\\w])" + esc(a) + "(?![\\w'])", "g"), b]);
  }
  const fix = (s) => (typeof s === "string" ? s.replace(re, (m) => map.get(m) || m) : s);
  for (const k in ITEMS) { const it = ITEMS[k]; it.name = fix(it.name); if (it.desc) it.desc = fix(it.desc); }
  for (const k in ACTIONS) { const a = ACTIONS[k]; a.name = fix(a.name); if (a.desc) a.desc = fix(a.desc); }
  if (typeof MONSTERS !== "undefined") for (const k in MONSTERS) { const m = MONSTERS[k]; m.name = fix(m.name); }
}
try { rsNames2Apply(); } catch (e) { console.warn("rsnames", e); }
if (typeof frzApply === "function") frzApply = ((o) => function () { const r = o.apply(this, arguments); try { rsNames2Apply(); } catch (e) {} return r; })(frzApply);
// 279-renames re-applies its own names on a 0 ms timer and from wrappers; run ours straight after.
setTimeout(() => { try { rsNames2Apply(); } catch (e) {} }, 0);
if (typeof rnApply === "function") rnApply = ((o) => function () { const r = o.apply(this, arguments); try { rsNames2Apply(); } catch (e) {} return r; })(rnApply);
