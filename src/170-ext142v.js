"use strict";
{
  const mkA = (e) => {
      if (ACTIONS[e.id]) return ACTIONS[e.id];
      const s = A7({ xp: 10, ...e, lvl: e._L, _E: e._L, _s: e._s || 0 });
      return ((s._L = e._L), (s._s = e._s || 0), (s._E = e._L), s);
    },
    it = (e, s, o, a) => (ITEMS[e] || item(e, s, o, a), ITEMS[e]),
    s = [
      ["sheep_fold", "Sheep fold", 25, 15, ["lamb_seed", "Lambs", "🐑", 25], { wool: 10, raw_beef: 2 }, ["wool", "Wool", 8, "🧶"]],
      ["goat_pen", "Goat pen", 45, 17, ["kid_seed", "Kids", "🐐", 45], { goat_milk: 6 }, ["goat_milk", "Goat milk", 20, "🥛"]],
      ["bee_hives", "Bee hives", 60, 19, ["bee_seed", "Bee colony", "🐝", 70], { honey: 4 }, ["honey", "Honey", 45, "🍯"]],
      ["pig_sty", "Pig sty", 75, 21, ["piglet_seed", "Piglets", "🐖", 100], { raw_beef: 8, leather: 2 }, null],
    ],
    addCrop = (e, [s, o, a, r, l, i, t]) => {
      t && it(t[0], t[1], t[2], { cat: "farm", emoji: t[3] });
      const [_, p, n, h] = l;
      if ((it(_, p, Math.round(h / 3), { cat: "farm", emoji: n }), !CROP_BY_ID[s])) {
        const r =
          "field" === e
            ? { id: s, name: o, lvl: a, cropItem: Object.keys(i)[0], f3: !0, y: [1, 1], _s: 0 }
            : {
                ...CROP_BY_ID.chicken_coop,
                id: s,
                seedName: p,
                name: o,
                emoji: n,
                lvl: a,
                out: Object.keys(i)[0],
                cropItem: Object.keys(i)[0],
                extra: [],
                _s: 0,
              };
        ((r._E = a), (r._L = a), CROPS.push(r), (CROP_BY_ID[s] = r));
      }
      mkA({
        id: ("field" === e ? "fa_" : "pa_") + s,
        st: e,
        name: o,
        _L: a,
        hp: r,
        inp: { [_]: 1 },
        out: i,
        icon: Object.keys(i)[0],
        crop: s,
      });
      try {
        (SHOP.seeds.some((e) => e.id === _) || SHOP.seeds.push({ id: _, price: h }),
          (SOURCES[_] ||= []).push("Shop (seeds)", "Seed stalls"));
      } catch (e) {}
      try {
        const e = ACTIONS.t_seed_stall_1?.thieve;
        e && a <= 60 && !e.loot.some((e) => e[0] === _) && e.loot.push([_, 0.15, 1, 2]);
      } catch (e) {}
    };
  ([
    ["wheat", "Wheat", 20, 14, ["wheat_seed", "Wheat seed", "🌾", 15], { grain: 6 }, ["grain", "Grain", 6, "🌾"]],
    ["berries", "Berry bushes", 35, 16, ["berry_seed", "Berry seed", "🫐", 30], { berries: 5 }, ["berries", "Berries", 14, "🫐"]],
    ["squash", "Squash", 50, 18, ["squash_seed", "Squash seed", "🎃", 50], { squash: 3 }, ["squash", "Squash", 40, "🎃"]],
    ["apples", "Apple orchard", 65, 20, ["apple_seed", "Apple sapling", "🌳", 80], { apples: 6 }, ["apples", "Apples", 30, "🍎"]],
    [
      "mushrooms",
      "Mushroom cellar",
      80,
      22,
      ["spore_seed", "Mushroom spores", "🍄", 120],
      { mushrooms: 4 },
      ["mushrooms", "Mushrooms", 70, "🍄"],
    ],
    [
      "golden_wheat",
      "Golden wheat",
      92,
      24,
      ["golden_seed", "Golden wheat seed", "✨", 200],
      { golden_grain: 4 },
      ["golden_grain", "Golden grain", 220, "🌟"],
    ],
  ].forEach((e) => addCrop("field", e)),
    s.forEach((e) => addCrop("pasture", e)));
  const o = [
    ["bread", "Bread", 5, "🍞", 18, { grain: 2 }],
    ["berry_pie", "Berry pie", 9, "🥧", 35, { berries: 3, grain: 1 }],
    ["cheese", "Cheese", 9, "🧀", 45, { goat_milk: 2 }],
    ["squash_soup", "Squash soup", 11, "🥣", 50, { squash: 1, veg_basket: 1 }],
    ["honey_cake", "Honey cake", 11, "🍰", 60, { honey: 1, grain: 2 }],
    ["apple_pie", "Apple pie", 12, "🥧", 65, { apples: 3, grain: 1 }],
    ["mushroom_stew", "Mushroom stew", 13, "🍲", 80, { mushrooms: 2, veg_basket: 1 }],
    ["golden_loaf", "Golden loaf", 13, "🥖", 92, { golden_grain: 2, honey: 1 }],
  ];
  for (const [e, s, a, r, l, i] of o)
    Object.keys(i).every((e) => ITEMS[e]) &&
      (it(e, s, 20 + 12 * a, { cat: "food", emoji: r, heal: a }),
      mkA({
        id: `c_${e}`,
        st: "range",
        name: `Bake ${s}`.replace("Bake Cheese", "Make Cheese").replace(/Bake (.*)(soup|stew)/, "Cook $1$2"),
        _L: l,
        hp: 10,
        inp: i,
        out: { [e]: 1 },
        icon: e,
      }));
  (it("ball_of_wool", "Ball of wool", 20, { cat: "craft", emoji: "🧶" }),
    mkA({
      id: "cr_spin_wool",
      st: "craft",
      name: "Spin Wool",
      _L: 26,
      hp: 6,
      inp: { wool: 2 },
      out: { ball_of_wool: 1 },
      icon: "ball_of_wool",
    }),
    ITEMS.sapphire &&
      mkA({
        id: "m_gem_rock",
        st: "mine",
        name: "Gem Rock",
        _L: 60,
        hp: 16,
        out: { sapphire: 1 },
        icon: "sapphire",
        bonus: [
          ["emerald", 0.35, 1],
          ["ruby", 0.18, 1],
          ["diamond", 0.06, 1],
        ],
      }));
}
try {
  (applyStars(), recalc());
} catch (e) {}
//# sourceURL=ext142v.js
