for (const id of [
  "silver_ring",
  "silver_necklace",
  "gold_ring",
  "gold_necklace",
  "sapphire_ring",
  "ring_of_protection",
  "necklace_of_warding",
  "ring_of_wealth",
  "amulet_of_strength",
  "leather_chaps",
  "leather_vambraces",
  "wizard_robe",
  "wizard_skirt",
  "shortbow",
  "bronze_defender",
  "iron_defender",
  "basic_rod",
  "warchief_cleaver",
  "mherb_1",
  "mherb_2",
  "mherb_3",
  "mherb_4",
  "mherb_5",
  "pot_mend_1",
  "healing_salve",
  "ink",
  "holy_water",
  "sapphire_dust",
  "emerald_dust",
  "ruby_dust",
  "diamond_dust",
  "flax",
  "bowstring",
  "ball_of_wool",
  "linen",
  "wool_bolt",
  "hare_fur",
  "otter_pelt",
  "fox_pelt",
  "wolf_pelt",
  "raw_chicken",
  "raw_beef",
  "basilisk_jaw",
  "dragonheart",
  "baby_nestling_jar",
  "spirit_essence",
  "revenant_ether",
  "ancient_emblem",
  "ancient_totem",
  "ancient_statuette",
  "ancient_relic",
  "obsidiancoin",
  "pumpkin",
  "trick_bag",
  "scroll_gust",
  "scroll_ember",
  "hex_lantern",
])
  ITEMS[id] && (ITEM_ART[id] = { v: 1 });
try {
  for (const r of DM_REC) for (let g = 1; g <= 3; g++) ITEM_ART[dmPot(r[0], g)] = { v: 1, as: `dm_pot_${g}` };
} catch (e) {}
try {
  for (const k in _iconCache) delete _iconCache[k];
} catch (e) {}
try {
  for (const k in GA_CACHE) delete GA_CACHE[k];
} catch (e) {}
const BK_ART = ["meadow", "forest", "hills", "wilds", "volcano", "swamp"];
{
  const s = document.createElement("style");
  ((s.textContent = BK_ART.map(
    (k) =>
      `body.bkok-${k} .b-scene.has-bk.bk-${k}{background:url(${artURL(`art/bk/${k}.webp`)}) center 60%/cover no-repeat!important}body.bkok-${k} .b-scene.has-bk.bk-${k} > .bk-bg{display:none}`,
  ).join("\n")),
    document.head.appendChild(s));
  for (const k of BK_ART) {
    const im = new Image();
    ((im.onload = () => document.body.classList.add(`bkok-${k}`)), (im.src = artURL(`art/bk/${k}.webp`)));
  }
}
//# sourceURL=artpass.js
