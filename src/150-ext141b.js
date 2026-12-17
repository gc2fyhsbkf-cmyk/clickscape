"use strict";
const F3_ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"],
  F3_TINT = ["#6ac84a", "#3aa86a", "#3a8ac8", "#8a5ad8", "#c84a8a", "#e8a030", "#e8e070"],
  F3_OLD_HERB = ["ghostsage", "embercress", "frostmint", "mendleaf", "ironroot", "rockroot", "duskbell"];
(it7("veg_seed", "Vegetable seeds", 4, "seed", "#b08a4a", { cat: "farm" }),
  it7("veg_basket", "Basket of vegetables", 40, "basket", "#c8763a", { cat: "farm", emoji: "🧺" }),
  item("veg_stew", "Vegetable stew", 60, { cat: "food", emoji: "🍲", heal: 12 }));
for (let e = 1; e <= 7; e++)
  (it7(`mherb_seed_${e}`, `Magic herb seed ${F3_ROMAN[e - 1]}`, Math.round(6 * Math.pow(2.4, e - 1)), "seed", F3_TINT[e - 1], {
    cat: "farm",
  }),
    it7(`mherb_${e}`, `Magic herbs ${F3_ROMAN[e - 1]}`, Math.round(30 * Math.pow(2.4, e - 1)), "herb", F3_TINT[e - 1], { cat: "herb" }));
FOODS.includes("veg_stew") || (FOODS.push("veg_stew"), FOODS.sort((e, t) => (ITEMS[t]?.heal || 0) - (ITEMS[e]?.heal || 0)));
const F3_KEEP = (e) =>
    /^fa_(flax_crop|starbloom|ascended_herb|exalted_herb|divine_herb|eternal_herb|godforged_herb|starmetal_herb|voidsteel_herb|primordial_herb)$/.test(
      e,
    ),
  F3_RETIRED = new Set();
for (const e of [...(STATION_ACTIONS.field || [])]) {
  F3_KEEP(VAR_OF[e.id] || e.id) || F3_RETIRED.add(e.id);
}
for (const e of F3_RETIRED) {
  const t = ACTIONS[e];
  ((t.retired = !0), (t._s = 99), (t._lock = !0), (t.lvl = LOCK));
}
STATION_ACTIONS.field = STATION_ACTIONS.field.filter((e) => !F3_RETIRED.has(e.id));
for (const e of Object.keys(VARS))
  if (F3_RETIRED.has(e)) {
    for (const t of VARS[e]) delete VAR_OF[t];
    delete VARS[e];
  }
const f3act = (e) => {
  A7(e);
  const t = ACTIONS[e.id];
  return ((t._E = e.lvl), (t._L = e.lvl), (t._s = e._s), t);
};
{
  const e = ACTIONS.fa_potato || { xp: 53, hp: 13 };
  (f3act({
    id: "fa_veg",
    st: "field",
    name: "Vegetables",
    lvl: 1,
    xp: e.xp,
    hp: e.hp,
    inp: { veg_seed: 1 },
    out: { veg_basket: 1 },
    icon: "veg_basket",
    crop: "veg",
    _s: 0,
  }),
    F3_OLD_HERB.forEach((e, t) => {
      const o = ACTIONS["fa_" + e] || { xp: 50 * Math.pow(1.8, t), hp: 10 + 2 * t, _L: 9 + 12 * t };
      f3act({
        id: `fa_mherb_${t + 1}`,
        st: "field",
        name: `Magic herbs ${F3_ROMAN[t]}`,
        lvl: o._L ?? o.lvl,
        xp: o.xp,
        hp: o.hp,
        inp: { [`mherb_seed_${t + 1}`]: 1 },
        out: { [`mherb_${t + 1}`]: 1 },
        icon: `mherb_${t + 1}`,
        crop: `mherb_${t + 1}`,
        _s: t,
      });
    }));
  const t = [
    { id: "veg", name: "Vegetables", lvl: 1, cropItem: "veg_basket" },
    ...F3_ROMAN.map((e, t) => ({
      id: `mherb_${t + 1}`,
      name: `Magic herbs ${e}`,
      lvl: ACTIONS[`fa_mherb_${t + 1}`]._L,
      cropItem: `mherb_${t + 1}`,
      _s: t,
    })),
  ];
  for (const e of t) {
    ((e.f3 = !0), (e.y = [1, 1]), CROPS.push(e));
    try {
      CROP_BY_ID[e.id] = e;
    } catch (e) {}
  }
  ((newContract = function () {
    const e = t.filter((e) => {
        const t = ACTIONS["fa_" + e.id];
        return t && !t._lock && LV.farming >= t.lvl;
      }),
      o = e[e.length - 1 - Math.floor(Math.random() * Math.min(2, e.length))] || t[0];
    S.fcon = { c: o.id, n: Math.max(10, Math.round(10 + LV.farming / 3)), prog: 0 };
  }),
    (openItem = ((e) =>
      function (o, r = 1) {
        if ("seed_pack" !== o) return e(o, r);
        if ((r = Math.min(r, have(o))) <= 0) return;
        remove(o, r);
        const a = Math.max(1, ...t.filter((e) => null != e._s && rankOf("farming") >= e._s).map((e) => e._s + 1));
        for (let e = 0; e < r; e++)
          (add("veg_seed", randInt(2, 5)), add(`mherb_seed_${Math.max(1, a - (Math.random() < 0.6 ? 0 : 1))}`, randInt(1, 3)));
      })(openItem)));
}
{
  const e = SHOP.seeds.filter((e) => "flax_crop_seed" === e.id);
  ((SHOP.seeds.length = 0), SHOP.seeds.push({ id: "veg_seed", price: 12 }, ...e, { id: "mherb_seed_1", price: 25 }));
}
const seedBack = () => Math.min(0.6, 0.1 + 0.03 * rankOf("farming") + 0.02 * (("function" == typeof room && room("garden")) || 0));
((doYield = ((e) =>
  function (t, o, r) {
    const a = e.apply(this, arguments);
    if ("field" === t && a > 0 && o?.inp)
      for (const [e, t] of Object.entries(o.inp))
        if (/_seed/.test(e)) {
          const o = binom(a * t, seedBack());
          o && add(e, o);
        }
    return a;
  })(doYield)),
  f3act({
    id: "c_veg_stew",
    st: "range",
    name: "Vegetable stew",
    lvl: 5,
    xp: 45,
    hp: 3,
    inp: { veg_basket: 1 },
    out: { veg_stew: 1 },
    burn: 30,
    icon: "veg_stew",
    _s: 0,
  }));
for (let e = 1; e <= 7; e++) {
  const t = (STATION_ACTIONS.thieve || []).filter((t) => !VAR_OF[t.id] && t._s === e - 1 && t.thieve),
    o = Math.round(0.9 * Math.max(20, ...t.map((e) => e.xp || 0))),
    r = 1 === e ? 12 : 10,
    a = {
      id: `seed_stall_${e}`,
      name: `Seed stall ${F3_ROMAN[e - 1]}`,
      lvl: r,
      xp: o,
      hp: 4 + e,
      icon: "🌱",
      loot: [[`mherb_seed_${e}`, 1, 1, 2], ["veg_seed", 0.5, 1, 3], ...(e > 1 ? [["mherb_seed_" + (e - 1), 0.3, 1, 2]] : [])],
    };
  f3act({
    id: `t_seed_stall_${e}`,
    st: "thieve",
    name: `Seed Stall ${F3_ROMAN[e - 1]}`,
    lvl: r,
    xp: o,
    hp: 4 + e,
    out: {},
    thieve: a,
    icon: "__cake_stall",
    _s: e - 1,
  });
}
const f3MonTier = (e) => {
  const t = e?.lvl || e?.cb || 1;
  return t <= 20 ? 1 : t <= 50 ? 2 : t <= 90 ? 3 : t <= 150 ? 4 : t <= 300 ? 5 : t <= 700 ? 6 : 7;
};
killMonster = ((e) =>
  function (t) {
    const o = e.apply(this, arguments);
    try {
      if (t && !t.delve) {
        const e = M.luck || 1;
        (Math.random() < 0.06 * e && add(`mherb_seed_${f3MonTier(t)}`, 1),
          f3MonTier(t) <= 3 && Math.random() < 0.06 * e && add("veg_seed", randInt(1, 3)));
      }
    } catch (e) {}
    return o;
  })(killMonster);
const F3_ING = {
    might: [
      "bronze_scimitar",
      "steel_scimitar",
      "bluesteel_scimitar",
      "ancientmetal_scimitar",
      "volcanic_scimitar",
      "dusksteel_scimitar",
      "dragon_scimitar",
    ],
    guard: ["copper_ore", "iron_ore", "bluesteel_ore", "ancientmetal_ore", "volcanic_ore", "dusk_ore", "dusk_ore"],
    aim: ["bronze_arrow", "iron_arrow", "steel_arrow", "bluesteel_arrow", "ancientmetal_arrow", "volcanic_arrow", "dragon_arrow"],
    focus: [
      "scroll_gust",
      "scroll_ember",
      "scroll_firebolt",
      "scroll_flameburst",
      "scroll_infernowave",
      "scroll_pyroclasm",
      "scroll_starfall",
    ],
    mend: ["shrimp", "trout", "salmon", "lobster", "swordfish", "shark", "anglerfish"],
    spirit: ["bones", "big_bones", "dragon_bones", "hydra_bones", "deepkin_bones", "superior_dragon_bones", "superior_dragon_bones"],
  },
  F3_QTY = {
    might: [1, 1, 1, 1, 1, 1, 1],
    guard: [2, 2, 2, 2, 2, 2, 4],
    aim: [5, 5, 5, 5, 5, 5, 5],
    focus: [2, 2, 2, 2, 2, 2, 2],
    mend: [1, 1, 1, 1, 1, 1, 1],
    spirit: [1, 1, 1, 1, 1, 1, 2],
  },
  F3_LINE = [
    ["might", "Might draught", 3, 1, "#e85a3a"],
    ["guard", "Guard draught", 8, 1, "#5ae05a"],
    ["mend", "Mending brew", 12, 1.1, "#f0e080"],
    ["aim", "Aim draught", 18, 1.1, "#3a8ac8"],
    ["focus", "Focus draught", 22, 1.1, "#b07ae8"],
    ["spirit", "Spirit tonic", 28, 1.2, "#3ad8c8"],
    ["battle", "Battle draught", 45, 1.6, "#2a2a2a"],
  ],
  potId = (e, t) => `pot_${e}_${t}`;
for (let e = 1; e <= 7; e++) {
  const t = 2 + e,
    o = Math.round(100 * (0.08 + 0.02 * e)) / 100,
    r = Math.round(20 * Math.pow(1.75, e - 1));
  for (const [a, s, _, n, i] of F3_LINE) {
    const d = potId(a, e),
      c =
        "might" === a
          ? { atk: [t, o], str: [t, o] }
          : "guard" === a
            ? { def: [t, o] }
            : "aim" === a
              ? { rng: [t, o] }
              : "focus" === a
                ? { mag: [t, o] }
                : "battle" === a
                  ? {
                      atk: [t + 1, o + 0.02],
                      str: [t + 1, o + 0.02],
                      def: [t + 1, o + 0.02],
                      rng: [t + 1, o + 0.02],
                      mag: [t + 1, o + 0.02],
                    }
                  : null,
      l = "mend" === a ? { heal: 10 + 6 * e, cat: "food" } : "spirit" === a ? { ppRestore: [50 + 10 * e, 0.2 + 0.02 * e] } : {};
    it7(d, `${s} ${F3_ROMAN[e - 1]}`, Math.round(80 * Math.pow(2.3, e - 1) * ("battle" === a ? 5 : 1)), "potion", i, {
      cat: "herb",
      ...(c ? { potion: c } : {}),
      ...l,
    });
    const h =
      "battle" === a
        ? { [potId("might", e)]: 1, [potId("guard", e)]: 1, [potId("aim", e)]: 1, [potId("focus", e)]: 1, [`mherb_${e}`]: 1 }
        : { vial_of_water: 1, [`mherb_${e}`]: 1 };
    if ("battle" !== a) {
      const t = F3_ING[a][e - 1];
      ITEMS[t] && (h[t] = F3_QTY[a][e - 1]);
    }
    f3act({
      id: `h_${d}`,
      st: "herb",
      name: `${s} ${F3_ROMAN[e - 1]}`,
      lvl: _,
      xp: Math.round(r * n),
      hp: 3 + e,
      inp: h,
      out: { [d]: 1 },
      icon: d,
      _s: e - 1,
    });
  }
}
for (const [e] of F3_LINE) {
  const t = `h_${potId(e, 1)}`;
  VARS[t] = [];
  for (let o = 2; o <= 7; o++) {
    const r = `h_${potId(e, o)}`;
    ((VAR_OF[r] = t), VARS[t].push(r), (ACTIONS[r].variantOf = t));
  }
}
(it7("pot_ward", "Ward salve", 4e3, "potion", "#a02ac8", { cat: "herb", potion: { dragonward: 1 } }),
  f3act({
    id: "h_pot_ward",
    st: "herb",
    name: "Ward salve",
    lvl: 35,
    xp: 90,
    hp: 6,
    inp: { vial_of_water: 1, mherb_3: 1, dragon_scale_dust: 1 },
    out: { pot_ward: 1 },
    icon: "pot_ward",
    _s: 2,
  }));
for (let e = 1; e <= 7; e++) FOODS.includes(potId("mend", e)) || FOODS.push(potId("mend", e));
FOODS.sort((e, t) => (ITEMS[t]?.heal || 0) - (ITEMS[e]?.heal || 0));
for (const e of [...(STATION_ACTIONS.herb || [])])
  /^h_pot_/.test(VAR_OF[e.id] || e.id) ||
    /elixir|crush_nest/.test(e.id) ||
    ((e.retired = !0), (e._s = 99), (e._lock = !0), (e.lvl = LOCK), F3_RETIRED.add(e.id));
STATION_ACTIONS.herb = STATION_ACTIONS.herb.filter((e) => !F3_RETIRED.has(e.id));
for (const e of Object.keys(VARS))
  if (F3_RETIRED.has(e)) {
    for (const t of VARS[e]) delete VAR_OF[t];
    delete VARS[e];
  }
{
  const e = SHOP.supplies?.find((e) => "prayer_potion" === e.id);
  e && ((e.id = "pot_spirit_1"), (e.price = 600));
}
((combatTick = ((e) =>
  function (t) {
    try {
      const e = PR(),
        t = S.combat,
        o = maxPP();
      if (t.fighting && t.mhp > 0 && e.pot && e.pp < 0.25 * o && !have("super_restore") && !have("prayer_potion"))
        for (let t = 7; t >= 1; t--) {
          const r = potId("spirit", t);
          if (have(r)) {
            remove(r, 1);
            const [t, a] = ITEMS[r].ppRestore;
            ((e.pp = Math.min(o, e.pp + t + o * a)), OFF || floaterOn("#php", "+🙏", "good"));
            break;
          }
        }
    } catch (e) {}
    return e.apply(this, arguments);
  })(combatTick)),
  (SOURCES.veg_seed = ["Shop (seeds)", "Seed stalls", "Monsters (weaker ones)", "Seed packs"]));
for (let e = 1; e <= 7; e++)
  SOURCES[`mherb_seed_${e}`] = [
    `Thieving: Seed stall ${F3_ROMAN[e - 1]}`,
    `Monsters ${["up to level 20", "21–50", "51–90", "91–150", "151–300", "301–700", "above 700"][e - 1]}`,
    ...(1 === e ? ["Shop (seeds)"] : []),
    "Seed packs",
  ];
const F3_MAP = {};
{
  const e = Object.values(ACTIONS).filter((e) => e.retired && "field" === e.st && !VAR_OF[e.id] && e.crop);
  for (const t of e) {
    const e = Object.keys(t.inp || {})[0],
      o = Object.keys(t.out || {})[0],
      r = /^a3h_|^herb$/.test(ITEMS[o]?.kind || ""),
      s =
        (Math.min(7, (t._E, (CROPS.find((e) => e.id === t.crop)?._s ?? t._sOrig ?? 0) + 1)),
        Math.min(7, Math.max(1, F3_OLD_HERB.indexOf(o) + 1 || (r ? 1 + Math.min(6, Math.floor(((t._E ?? 1) - 1) / 14)) : 0))));
    (e && (F3_MAP[e] = r ? `mherb_seed_${s}` : "veg_seed"), o && "flax" !== o && (F3_MAP[o] = r ? `mherb_${s}` : "veg_basket"));
  }
  const t = {
    attack_potion: "might_1",
    strength_potion: "might_1",
    super_attack: "might_3",
    super_strength: "might_3",
    defence_potion: "guard_1",
    super_defence: "guard_3",
    ranging_potion: "aim_3",
    magic_potion: "focus_3",
    holy_brew: "mend_3",
    celestial_brew: "mend_6",
    prayer_potion: "spirit_2",
    super_restore: "spirit_4",
    dragonward_potion: "WARD",
    super_combat: "battle_4",
    overload: "battle_5",
    divine_overload: "battle_7",
  };
  for (const [e, o] of Object.entries(t)) ITEMS[e] && (F3_MAP[e] = "WARD" === o ? "pot_ward" : `pot_${o}`);
}
const f3Loot = (e) => (Array.isArray(e) ? e.map((e) => (Array.isArray(e) && F3_MAP[e[0]] ? [F3_MAP[e[0]], ...e.slice(1)] : e)) : e);
try {
  for (const e of MONSTERS) (e.drops && (e.drops = f3Loot(e.drops)), e.loot && (e.loot = f3Loot(e.loot)));
} catch (e) {}
try {
  for (const e of Object.values(ACTIONS)) e.thieve?.loot && (e.thieve.loot = f3Loot(e.thieve.loot));
} catch (e) {}
try {
  for (const e in IMP_LOOT) IMP_LOOT[e] = f3Loot(IMP_LOOT[e]);
  for (const e in CRATES) CRATES[e].loot && (CRATES[e].loot = f3Loot(CRATES[e].loot));
} catch (e) {}
try {
  ((SEED_TABLE.length = 0),
    SEED_TABLE.push(
      ["veg_seed", 40],
      ["mherb_seed_1", 30],
      ["mherb_seed_2", 18],
      ["mherb_seed_3", 8],
      ["mherb_seed_4", 3],
      ["flax_crop_seed", 20],
    ));
} catch (e) {}
function f3Migrate() {
  if (!S?.bank || S.lifetime.farm3) return;
  S.lifetime.farm3 = 1;
  const e = {};
  for (const [t, o] of Object.entries(F3_MAP)) {
    const r = S.bank[t] || 0;
    if (!(r > 0)) continue;
    const a = "veg_basket" !== o || /_seed$/.test(t) ? r : Math.ceil(r / 4);
    (delete S.bank[t], add(o, a), (e[o] = (e[o] || 0) + a), S.locked?.[t] && ((S.locked[o] = S.locked[t]), delete S.locked[t]));
  }
  Array.isArray(S.combat?.pots) && (S.combat.pots = S.combat.pots.map((e) => F3_MAP[e] || e));
  for (const e of ["field", "herb"]) {
    const t = S.target?.[e];
    if (t && F3_RETIRED.has(t)) {
      const o = Object.keys(ACTIONS[t]?.out || {})[0],
        r = F3_MAP[o],
        a = Object.values(ACTIONS).find((t) => t.st === e && !t.retired && !VAR_OF[t.id] && r && t.out?.[r]);
      ((S.target[e] = a?.id || ("field" === e ? "fa_veg" : "h_pot_might_1")), (S.prog[e] = 0));
    }
  }
  S.fcon && !CROPS.find((e) => e.f3 && e.id === S.fcon.c) && (S.fcon = null);
  const t = Object.keys(e).length;
  t &&
    setTimeout(
      () =>
        toast(
          `🌱 Farming & Herbalism were simplified: your old seeds, herbs, vegetables and potions became ${Object.entries(e)
            .slice(0, 5)
            .map(([e, t]) => `${fmt(t)}× ${ITEMS[e].name}`)
            .join(", ")}${t > 5 ? ` and ${t - 5} more` : ""}.`,
          "pet",
          1e4,
        ),
      2500,
    );
}
try {
  f3Migrate();
} catch (e) {
  console.warn("farm3", e);
}
load = ((e) =>
  function () {
    const t = e.apply(this, arguments);
    try {
      f3Migrate();
    } catch (e) {}
    return t;
  })(load);
try {
  (applyStars(), recalc());
} catch (e) {}
//# sourceURL=ext141b.js
