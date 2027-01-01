"use strict";
// v14.74: unobtainable items are deleted (Daniel: "if it can't be obtained, it's not needed").
// DEL_ITEMS: items only retired recipes made, that nothing live uses, drops or sells, plus the old herbs and their seeds,
// the old draughts, glyphstones and the cut wind/water/lightning scrolls.
// DEL_ACTS: the 974 recipes retired in every state of the game (checked at ★0, ★6 and ★17, every skill 99; housing and
// training camp recipes open and close, so they are never listed). They are deleted 11 s after load, once item prices
// (worked out at load from the recipes) and recipe variants are set: deleting them earlier moved those numbers.
// v14.87: old recipes are deleted at load by 425-freeze.js (anything not in the fixed table); this file keeps the item clean-up.
const DEL_ACTS = [],
  DEL_ITEMS = ["abyssguard_dagger", "aegisite_dagger", "bastion_dagger", "birch_garden_bench", "birch_table", "briarrose", "briarrose_seed", "cabbage", "carved_oak_bench", "cedar_bow", "crude_chair", "divine_dagger", "dozebloom", "dozebloom_seed", "duskbell", "duskbell_seed", "elder_ornate_throne", "elm_bow", "embercress", "embercress_seed", "enchanted_portal_frame", "eternal_dagger", "everwall_dagger", "exalted_dagger", "eye_of_newt", "eye_of_newt_seed", "fangbane", "fangbane_seed", "frostmint", "frostmint_seed", "gb_bedroll2", "ghostsage", "ghostsage_seed", "gild_ancientmetal_dagger", "gild_ancientmetal_full_helm", "gild_ancientmetal_harpoon", "gild_ancientmetal_hatchet", "gild_ancientmetal_kiteshield", "gild_ancientmetal_pickaxe", "gild_ancientmetal_platebody", "gild_ancientmetal_platelegs", "gild_ancientmetal_scimitar", "gild_ascended_dagger", "gild_ascended_full_helm", "gild_ascended_harpoon", "gild_ascended_hatchet", "gild_ascended_kiteshield", "gild_ascended_pickaxe", "gild_ascended_platebody", "gild_ascended_platelegs", "gild_ascended_scimitar", "gild_bluesteel_dagger", "gild_bluesteel_full_helm", "gild_bluesteel_harpoon", "gild_bluesteel_hatchet", "gild_bluesteel_kiteshield", "gild_bluesteel_pickaxe", "gild_bluesteel_platebody", "gild_bluesteel_platelegs", "gild_bluesteel_scimitar", "gild_divine_dagger", "gild_divine_full_helm", "gild_divine_harpoon", "gild_divine_hatchet", "gild_divine_kiteshield", "gild_divine_pickaxe", "gild_divine_platebody", "gild_divine_platelegs", "gild_divine_scimitar", "gild_dragon_dagger", "gild_dusksteel_dagger", "gild_eternal_dagger", "gild_eternal_full_helm", "gild_eternal_harpoon", "gild_eternal_hatchet", "gild_eternal_kiteshield", "gild_eternal_pickaxe", "gild_eternal_platebody", "gild_eternal_platelegs", "gild_eternal_scimitar", "gild_exalted_dagger", "gild_exalted_full_helm", "gild_exalted_harpoon", "gild_exalted_hatchet", "gild_exalted_kiteshield", "gild_exalted_pickaxe", "gild_exalted_platebody", "gild_exalted_platelegs", "gild_exalted_scimitar", "gild_godforged_dagger", "gild_godforged_full_helm", "gild_godforged_harpoon", "gild_godforged_hatchet", "gild_godforged_kiteshield", "gild_godforged_pickaxe", "gild_godforged_platebody", "gild_godforged_platelegs", "gild_godforged_scimitar", "gild_primal_dagger", "gild_primal_full_helm", "gild_primal_harpoon", "gild_primal_hatchet", "gild_primal_kiteshield", "gild_primal_pickaxe", "gild_primal_platebody", "gild_primal_platelegs", "gild_primal_scimitar", "gild_primordial_dagger", "gild_primordial_full_helm", "gild_primordial_harpoon", "gild_primordial_hatchet", "gild_primordial_kiteshield", "gild_primordial_pickaxe", "gild_primordial_platebody", "gild_primordial_platelegs", "gild_primordial_scimitar", "gild_starmetal_dagger", "gild_starmetal_full_helm", "gild_starmetal_harpoon", "gild_starmetal_hatchet", "gild_starmetal_kiteshield", "gild_starmetal_pickaxe", "gild_starmetal_platebody", "gild_starmetal_platelegs", "gild_starmetal_scimitar", "gild_steel_dagger", "gild_steel_full_helm", "gild_steel_harpoon", "gild_steel_hatchet", "gild_steel_kiteshield", "gild_steel_pickaxe", "gild_steel_platebody", "gild_steel_platelegs", "gild_steel_scimitar", "gild_void_dagger", "gild_void_full_helm", "gild_void_hatchet", "gild_void_kiteshield", "gild_void_pickaxe", "gild_void_platebody", "gild_void_platelegs", "gild_void_scimitar", "gild_voidsteel_dagger", "gild_voidsteel_full_helm", "gild_voidsteel_harpoon", "gild_voidsteel_hatchet", "gild_voidsteel_kiteshield", "gild_voidsteel_pickaxe", "gild_voidsteel_platebody", "gild_voidsteel_platelegs", "gild_voidsteel_scimitar", "gild_volcanic_dagger", "gilded_throne", "godforged_dagger", "gstaff_1", "gstaff_2", "gstaff_3", "gstaff_4", "gstaff_5", "gstaff_6", "gstaff_7", "haloguard_dagger", "halowort", "halowort_seed", "ironroot", "ironroot_seed", "ironwood_bow", "lunarite_dagger", "magic_longbow", "magic_shortbow", "mendleaf", "mendleaf_seed", "nullstone_dagger", "oak_chair", "oak_dining_table", "onion", "overload", "pot_aim_1", "pot_aim_2", "pot_aim_3", "pot_aim_4", "pot_aim_5", "pot_aim_6", "pot_aim_7", "pot_battle_1", "pot_battle_2", "pot_battle_3", "pot_battle_4", "pot_battle_5", "pot_battle_6", "pot_battle_7", "pot_focus_1", "pot_focus_2", "pot_focus_3", "pot_focus_4", "pot_focus_5", "pot_focus_6", "pot_focus_7", "pot_guard_1", "pot_guard_2", "pot_guard_3", "pot_guard_4", "pot_guard_5", "pot_guard_6", "pot_guard_7", "pot_mend_1", "pot_mend_2", "pot_mend_3", "pot_mend_4", "pot_mend_5", "pot_mend_6", "pot_mend_7", "pot_might_1", "pot_might_2", "pot_might_3", "pot_might_4", "pot_might_5", "pot_might_6", "pot_might_7", "pot_spirit_2", "pot_spirit_3", "pot_spirit_4", "pot_spirit_5", "pot_spirit_6", "pot_spirit_7", "potato_cactus", "potato_cactus_seed", "primordial_dagger", "redmaple_wardrobe", "redwood_bow", "rockroot", "rockroot_seed", "starmetal_dagger", "strawberry", "sunfennel", "sunfennel_seed", "super_combat", "titanite_dagger", "tomato", "voidsteel_dagger", "watermelon", "wooden_bookcase", "worldstone_dagger"],
  DEL_RE = /^(dmp_|scroll_(wind|water|lightning)_\d)|_glyphstone$/;
function delRun(acts) {
  let n = 0,
    m = 0;
  const gone = new Set(acts ? DEL_ACTS.filter((id) => ACTIONS[id]?.retired) : []);
  for (const id of gone) delete ACTIONS[id], n++;
  for (const st in STATION_ACTIONS) STATION_ACTIONS[st] = STATION_ACTIONS[st].filter((a) => a && !gone.has(a.id));
  // a station pointed at a deleted recipe moves to the best one you can do there
  for (const st in S.target || {})
    if (gone.has(S.target[st])) {
      const L = LV[STATIONS[st]?.skill] || 1,
        b = (STATION_ACTIONS[st] || []).filter((a) => !a.retired && !a._lock && a.lvl <= L).sort((x, y) => y.lvl - x.lvl)[0];
      S.target[st] = b ? b.id : null;
    }
  acts && gone.size && recalc();
  const used = new Set();
  for (const a of Object.values(ACTIONS)) {
    try {
      for (const k in a.inp || {}) used.add(k);
      for (const k in a.out || {}) used.add(k);
      for (const x of a.spot || []) used.add(x[0]);
    } catch (e) {}
  }
  // farm plot crops are live: their produce and seeds stay, except the axed old herbs
  const AXE = /^(ghostsage|halowort|briarrose|embercress|frostmint|mendleaf|sunfennel|dozebloom|ironroot|potato_cactus|rockroot|fangbane|duskbell|eye_of_newt)(_seed)?$/;
  try {
    for (const c of CROPS) for (const k of [c.id, c.out, c.cropItem, c.seedItem, c.id + "_seed"]) k && !AXE.test(k) && used.add(k);
  } catch (e) {}
  const items = new Set(DEL_ITEMS.filter((k) => !used.has(k)));
  for (const k of Object.keys(ITEMS)) DEL_RE.test(k) && !used.has(k) && items.add(k);
  for (const k of items) {
    if (!ITEMS[k]) continue;
    S.bank && delete S.bank[k];
    delete ITEMS[k];
    try {
      delete SOURCES[k];
    } catch (e) {}
    m++;
  }
  // lists that name items: drop the deleted ones (v14.78: FOODS still held them and broke the combat screen)
  const keep = (L, f) => {
    try {
      L.splice(0, L.length, ...L.filter(f));
    } catch (e) {}
  };
  keep(GE_ITEMS, (k) => ITEMS[k]);
  keep(FOODS, (k) => ITEMS[k]);
  keep(CROPS, (c) => ITEMS[c.cropItem || c.out || c.id]);
  keep(POTIONS, (p) => !p.herb || ITEMS[p.herb]);
  try {
    (CV_STOCK = null), (USES = null), (CH_MAKER = null), (FH_PLAN = null), (LAD = null);
  } catch (e) {}
  DEL_DONE = [(DEL_DONE?.[0] || 0) + n, (DEL_DONE?.[1] || 0) + m];
}
let DEL_DONE = null;
try {
  delRun();
} catch (e) {
  console.warn("cleanup", e);
}
//# sourceURL=cleanup.js
