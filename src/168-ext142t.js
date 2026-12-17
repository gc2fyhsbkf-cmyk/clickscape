"use strict";
{
  const mkA = (e) => {
      if (ACTIONS[e.id]) return ACTIONS[e.id];
      const r = A7({ xp: 10, out: {}, ...e, lvl: e._L, _E: e._L, _s: e._s || 0 });
      return ((r._L = e._L), (r._s = e._s || 0), (r._E = e._L), r);
    },
    down = (e, r) => {
      const a = ACTIONS[e];
      a && ((a._s = 0), (a._L = r), (a._E = r), (a.lvl = r), delete a._lock);
    },
    e = [
      ["p_feathers", "Feather Offering", 10, 6, { feather: 25 }, "feather"],
      ["p_seeds", "Seed Offering", 20, 8, { veg_seed: 10 }, "veg_seed"],
      ["p_incense", "Herb Incense", 30, 10, { mherb_1: 2, logs: 1 }, "mherb_1"],
      ["p_scrolls", "Scroll Offering", 40, 12, { scroll_water_1: 10, scroll_wind_1: 10 }, "scroll_water_1"],
      ["p_sapphire", "Sapphire Offering", 48, 14, { sapphire: 2 }, "sapphire"],
      ["p_emerald", "Emerald Offering", 56, 15, { emerald: 2 }, "emerald"],
      ["p_idol", "Carved Idol", 64, 16, { oak_plank: 3 }, "oak_plank"],
      ["p_ruby", "Ruby Offering", 72, 17, { ruby: 2 }, "ruby"],
      ["p_herbseeds", "Herb Seed Offering", 80, 18, { mherb_seed_1: 15 }, "mherb_seed_1"],
      ["p_diamond", "Diamond Offering", 88, 19, { diamond: 2 }, "diamond"],
      ["p_grand", "Grand Offering", 95, 20, { sapphire: 1, emerald: 1, ruby: 1, diamond: 1, mherb_2: 1 }, "diamond"],
    ];
  for (const [r, a, t, l, _, o] of e)
    Object.keys(_).every((e) => ITEMS[e]) && mkA({ id: r, st: "altar", name: a, _L: t, hp: l, inp: _, icon: o });
  [
    ["ag_riverside", "Riverside Rooftops", 25, "alkharid"],
    ["ag_quarry", "Quarry Scramble", 40, "varrock"],
    ["ag_cliffs", "Cliffside Climb", 55, "canifis"],
    ["ag_canopy", "Canopy Run", 70, "seers"],
    ["ag_pass", "Mountain Pass", 85, "rellekka"],
    ["ag_spire", "Storm Spire", 95, "ardougne"],
  ].forEach(([e, r, a, t], l) => {
    const _ = 12 + 2 * (l + 1);
    mkA({
      id: e,
      st: "rooftop_course",
      name: r,
      _L: a,
      hp: _,
      icon: "__ag",
      rooftop_course: { id: t, name: r, lvl: a, xp: 10, hp: _, mark: 0.05 + 0.01 * l },
    });
  });
  const a = [
    [
      "t0_warrior",
      "Pickpocket Warrior",
      20,
      5,
      "⚔️",
      [12, 30],
      [
        ["iron_bar", 0.15, 1, 2],
        ["sapphire", 0.02, 1, 1],
      ],
    ],
    [
      "t0_silver_stall",
      "Silversmith's Stall",
      30,
      6,
      "🥈",
      null,
      [
        ["silver_bar", 1, 1, 1],
        ["sapphire", 0.02, 1, 1],
      ],
    ],
    [
      "t0_rogue",
      "Pickpocket Rogue",
      38,
      6,
      "🗡️",
      [20, 50],
      [
        ["emerald", 0.03, 1, 1],
        ["steel_arrowtips", 0.2, 5, 15],
      ],
    ],
    [
      "t0_gem_stall",
      "Jeweller's Stall",
      46,
      7,
      "💎",
      null,
      [
        ["sapphire", 0.5, 1, 1],
        ["emerald", 0.3, 1, 1],
        ["ruby", 0.15, 1, 1],
        ["diamond", 0.05, 1, 1],
      ],
    ],
    [
      "t0_guard",
      "Pickpocket Guard",
      55,
      7,
      "💂",
      [35, 80],
      [
        ["steel_bar", 0.2, 1, 2],
        ["ruby", 0.02, 1, 1],
      ],
    ],
    [
      "t0_squire",
      "Pickpocket Squire",
      65,
      8,
      "🛡️",
      [60, 140],
      [
        ["gold_bar", 0.15, 1, 2],
        ["diamond", 0.015, 1, 1],
      ],
    ],
    [
      "t0_gold_stall",
      "Goldsmith's Stall",
      75,
      8,
      "🥇",
      null,
      [
        ["gold_bar", 1, 1, 1],
        ["ruby", 0.05, 1, 1],
      ],
    ],
    [
      "t0_templar",
      "Pickpocket Templar",
      85,
      9,
      "⚜️",
      [100, 240],
      [
        ["cut_ruby", 0.05, 1, 1],
        ["cut_diamond", 0.03, 1, 1],
      ],
    ],
    [
      "t0_champion",
      "Pickpocket Champion",
      95,
      10,
      "🦸",
      [180, 420],
      [
        ["cut_diamond", 0.06, 1, 1],
        ["gold_bar", 0.2, 1, 3],
      ],
    ],
  ];
  for (const [e, r, t, l, _, o, i] of a) {
    const a = i.filter((e) => ITEMS[e[0]]),
      s = { id: e.slice(3), name: r, lvl: t, xp: 10, hp: l, icon: _, loot: a };
    (o && (s.coins = o),
      /Pickpocket/.test(r) && (s.clue = [t < 50 ? "medium" : "hard", 0.004]),
      mkA({ id: e, st: "thieve", name: r, _L: t, hp: l, icon: /stall/.test(e) ? "__cake_stall" : "__man", thieve: s }));
  }
  (down("h_wagtail", 19), down("h_hare", 33));
  const t = ITEMS.ascended_pelt,
    l = [
      ["h_heron", "Pond Herons", 45, 14, { raw_shrimp: 3 }, { feather: 12 }, null],
      ["h_otter", "River Otters", 58, 16, { raw_trout: 2 }, { otter_pelt: 1 }, ["otter_pelt", "Otter Pelt", 600, "#6a4a2a"]],
      ["h_fox", "Red Foxes", 70, 18, { raw_beef: 2 }, { fox_pelt: 1 }, ["fox_pelt", "Fox Pelt", 1100, "#c8602a"]],
      ["h_wolf", "Grey Wolves", 82, 20, { raw_beef: 4 }, { wolf_pelt: 1, wolf_bones: 1 }, ["wolf_pelt", "Wolf Pelt", 1900, "#8a8a8a"]],
      ["h_bear", "Brown Bears", 94, 22, { raw_salmon: 4 }, { bear_pelt: 1 }, ["bear_pelt", "Bear Pelt", 3200, "#5a3a1a"]],
    ];
  for (const [e, r, a, _, o, i, s] of l)
    (s &&
      !ITEMS[s[0]] &&
      (item(s[0], s[1], s[2], { cat: "drop", kind: t?.kind || "hide", tint: s[3] }), (SOURCES[s[0]] ||= []).push(`Hunter ${a} (${r})`)),
      Object.keys(o).every((e) => ITEMS[e]) &&
        Object.keys(i).every((e) => ITEMS[e]) &&
        mkA({ id: e, st: "hunt", name: r, _L: a, hp: _, inp: o, out: i, icon: Object.keys(i)[0] }));
}
try {
  (applyStars(), recalc());
} catch (e) {}
//# sourceURL=ext142t.js
