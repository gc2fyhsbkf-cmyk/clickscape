"use strict";
// v14.73: Meals (Daniel's design). A base (bread, pastry, stock) filled with food of one group (fish, meat, veg),
// taken from your lowest-heal food first. A meal heals 80% of the heal that went in, but more per food-bag slot than any one food.
// Fixed numbers below. Art: existing bread / pie / stew pictures until the meal icons arrive.
const ML_BASES = [
    // id, name, Cooking level, work, inputs, value, art
    ["pastry", "Pastry", 40, 30, { grain: 2 }, 30, "bread"],
    ["stock", "Stock", 65, 40, { veg_basket: 1, vial_of_water: 1 }, 60, "squash_soup"],
  ],
  ML_TIERS = [
    // kind, base item, Cooking level, work, heal capacity (food that goes in), heal (raw, shown x10), art
    ["sandwich", "bread", 20, 50, 40, 32, "bread"],
    ["pie", "pastry", 45, 70, 120, 96, "apple_pie"],
    ["stew", "stock", 70, 90, 300, 240, "veg_stew"],
  ],
  ML_GROUPS = {
    fish: ["shrimp", "sardine", "trout", "pike", "salmon", "eel", "carp", "perch", "mackerel", "bass", "lobster", "halibut", "grouper", "marlin", "swordfish", "monkfish", "shark", "manta_ray", "anglerfish", "sailfish", "voidborn_eel", "starlight_ray", "hearty_trout", "hearty_salmon", "hearty_swordfish", "hearty_monkfish", "hearty_manta_ray", "hearty_anglerfish", "hearty_sailfish", "ascended_fish", "exalted_fish", "divine_fish", "eternal_fish", "godforged_fish", "starmetal_fish", "voidsteel_fish", "primordial_fish"],
    meat: ["cooked_chicken", "cooked_meat", "cooked_bird"],
    veg: ["potato", "onion", "cabbage", "tomato", "strawberry", "watermelon", "squash_soup", "veg_stew", "mushroom_stew"],
  },
  ML_GNAME = { fish: "Fish", meat: "Meat", veg: "Veg" };
function mlFoods(g) {
  return ML_GROUPS[g].filter((id) => ITEMS[id]?.heal > 0).sort((a, b) => ITEMS[a].heal - ITEMS[b].heal);
}
// lowest-heal food first until the capacity is filled
function mlFill(g, cap) {
  const L = mlFoods(g),
    out = {};
  let left = cap;
  for (const id of L) {
    if (left <= 0) break;
    const h = ITEMS[id].heal,
      n = Math.min(have(id), Math.ceil(left / h));
    n > 0 && ((out[id] = n), (left -= n * h));
  }
  if (left > 0) {
    // not enough food: ask for the rest as the cheapest food so the card shows what is missing
    const id = L[0];
    id && (out[id] = (out[id] || 0) + Math.ceil(left / ITEMS[id].heal));
  }
  return out;
}
const ML_IDS = [];
try {
  const xpOf = (L, hp) => Math.round(xfCurve(L) * hp * 10) / 10,
    mk = (a, L, art) => {
      const xp = xpOf(L, a.hp),
        hp = a.hp,
        fix = (k, v, g) => Object.defineProperty(a, k, { get: g ? Object.assign(() => v, g) : () => v, set() {}, configurable: !0, enumerable: !0 });
      // level, work and XP are fixed numbers: later passes can't move them
      (fix("xp", xp, { _xf: 1, _xpr: 1 }), fix("hp", hp), fix("lvl", L), fix("_L", L), fix("_s", 0), fix("_s0", 0));
      // v14.80: a later pass gave pies and stews a star (3 and 4) and the star pass then set their work to 2,816 and 13,824
      ACTIONS[a.id] = a;
      (STATION_ACTIONS[a.st] ||= []).push(a);
      ML_IDS.push(a.id);
    };
  for (const [id, name, L, hp, inp, val, art] of ML_BASES) {
    ITEMS[id] || item(id, name, val, { cat: "craft" });
    ITEM_ART[id] ||= { v: 1, as: art };
    mk({ id: "ml_" + id, st: "range", name: name, hp: hp, inp: inp, out: { [id]: 1 }, icon: id }, L, art);
  }
  for (const [kind, base, L, hp, cap, heal, art] of ML_TIERS)
    for (const g of Object.keys(ML_GROUPS)) {
      const id = `meal_${g}_${kind}`,
        name = `${ML_GNAME[g]} ${kind[0].toUpperCase() + kind.slice(1)}`;
      item(id, name, 4 * heal, { cat: "food", heal: heal, meal: 1, desc: `A meal: heals ${heal * 10}. Made from a ${ITEMS[base]?.name || base} and ${cap * 10} healing worth of ${g}, lowest-heal ${g} first.` });
      ITEM_ART[id] = { v: 1, as: art };
      const a = { id: "ml_" + id, st: "range", name: name, hp: hp, out: { [id]: 1 }, icon: id, _meal: [g, base, cap] };
      Object.defineProperty(a, "inp", { get: () => ({ [base]: 1, ...mlFill(g, cap) }), set() {}, configurable: !0, enumerable: !0 });
      mk(a, L, art);
    }
  STATION_ACTIONS.range.sort((a, b) => a.lvl - b.lvl);
  try {
    USES = null;
  } catch (e) {}
} catch (e) {
  console.warn("meals", e);
}
// item pages: foods say they go into meals; bases say which meals use them
ipExtraUses = ((o) =>
  function (id) {
    const R = o.apply(this, arguments);
    try {
      for (const g in ML_GROUPS)
        ML_GROUPS[g].includes(id) &&
          R.push(ipRow(itemIcon(`meal_${g}_sandwich`), `${ML_GNAME[g]} meals (sandwich, pie, stew)`, "Cooking range · lowest-heal food goes in first", 'data-nav="skill"'));
    } catch (e) {}
    return R;
  })(ipExtraUses);
//# sourceURL=meals.js
