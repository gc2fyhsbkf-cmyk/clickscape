"use strict";
// v15.00 (Daniel, 29 Dec)
// 1) Fox / Otter / Bear hides and lined cloths are the Steel / Blue Steel / Ancient rows of ranged and magic armour,
//    the same pattern as Ferrous (Hare-lined Leather / Fur-trimmed Wool) and Gold (Wolfhide / Wolf-lined Cloth).
// 2) The Wolf Pelt and Otter Pelt recipe names were swapped.
// 3) Effigies: stuffed pelt figures, Crafting. Dark Magic fodder (melt value = price). Fixed work, XP = work x the
//    Crafting curve at that level; price = 1.25 x inputs.
const HD_ART_OWN = new Set(["effigy_fox"]);
const HD_SWAP = {
  steel: { hardened_leather: "pt_steel_hide", silk_bolt: "pt_steel_cloth" },
  bluesteel: { green_dragonhide: "pt_bluesteel_hide", blessed_silk: "pt_bluesteel_cloth" },
  ancientmetal: { blue_dragonhide: "pt_ancientmetal_hide", sacred_silk: "pt_ancientmetal_cloth" },
};
const HD_NAMES = {
  cr_pt_gold_hide: "Wolfhide",
  cr_pt_gold_cloth: "Wolf-lined Cloth",
  cr_pt_bluesteel_hide: "Otterhide",
  cr_pt_bluesteel_cloth: "Otter-lined Cloth",
};
// [pelt, name, Crafting level, work, XP, price]
const HD_EFF = [
  ["badger_pelt", "Badger", 10, 40, 210, 80],
  ["fox_pelt", "Fox", 58, 60, 1383, 178],
  ["otter_pelt", "Otter", 68, 80, 2283, 1098],
  ["wolf_pelt", "Wolf", 80, 100, 3510, 488],
  ["bear_pelt", "Bear", 90, 160, 6861, 4383],
];
const hdFix = (a, k, v) => {
  try {
    Object.defineProperty(a, k, { get: () => v, set() {}, configurable: !0, enumerable: !0 });
  } catch (e) {}
};
function hdApply() {
  for (const [t, sw] of Object.entries(HD_SWAP))
    for (const id of Object.keys(ACTIONS)) {
      if (!id.startsWith(`cr_rm_${t}_`)) continue;
      const a = ACTIONS[id],
        inp = a?.inp;
      if (!inp || !Object.keys(inp).some((k) => sw[k])) continue;
      const n = {};
      for (const [k, q] of Object.entries(inp)) n[sw[k] || k] = q;
      hdFix(a, "inp", n);
    }
  for (const [id, nm] of Object.entries(HD_NAMES)) ACTIONS[id] && ACTIONS[id].name !== nm && hdFix(ACTIONS[id], "name", nm);
}
HD_EFF.forEach(([pelt, w, L, hp, xp, price]) => {
  const id = `effigy_${pelt.replace("_pelt", "")}`;
  item(id, `${w} Effigy`, price, { cat: "craft", desc: `A stuffed ${w.toLowerCase()} figure, stitched from pelts and wool. Collectors like them; Dark Magic melts them.` });
  try {
    PRICE[id] = price;
  } catch (e) {}
  ITEM_ART[id] = HD_ART_OWN.has(id) ? { v: 1 } : { v: 1, as: pelt }; // own art where it exists (Higgsfield)
  const a = { id: `cr_${id}`, st: "craft", name: `${w} Effigy`, lvl: L, _L: L, _E: L, _s: 0, _s0: 0, icon: id, inp: { [pelt]: 2, wool_bolt: 1 }, out: { [id]: 1 } };
  act3(a);
  hdFix(a, "xp", xp);
  hdFix(a, "hp", hp);
});
hdApply();
frzApply = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      hdApply();
    } catch (e) {}
    return r;
  })(frzApply);
