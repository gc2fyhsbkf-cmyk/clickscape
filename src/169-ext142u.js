"use strict";
{
  const mkA = (e) => {
      if (ACTIONS[e.id]) return ACTIONS[e.id];
      const t = A7({ xp: 10, ...e, lvl: e._L, _E: e._L, _s: e._s || 0 });
      return ((t._L = e._L), (t._s = e._s || 0), (t._E = e._L), t);
    },
    has = (e) => Object.keys(e).every((e) => ITEMS[e]);
  ITEMS.ink ||
    item("ink", "Glyph Ink", 30, { cat: "herb", emoji: "🖋️", tint: "#2a2a4a", desc: "Herbalism ink for enchanting at the Glyph altar." });
  const e = [
    ["sapphire", "Sapphire Dust", "#2a4ad8", 35],
    ["emerald", "Emerald Dust", "#2ab84a", 48],
    ["ruby", "Ruby Dust", "#d0202a", 60],
    ["diamond", "Diamond Dust", "#e8f0ff", 72],
  ];
  for (const [t, n, a, i] of e) {
    const e = `${t}_dust`;
    (ITEMS[e] ||
      item(e, n, Math.round(0.8 * (ITEMS[t]?.value || 50)), {
        cat: "herb",
        emoji: "✨",
        tint: a,
        desc: "Ground gem, used for enchanting.",
      }),
      ITEMS[t] && mkA({ id: `h_grind_${t}`, st: "herb", name: `Grind ${n}`, _L: i, hp: 6, inp: { [t]: 1 }, out: { [e]: 2 }, icon: e }));
  }
  (mkA({ id: "h_ink", st: "herb", name: "Mix Ink", _L: 20, hp: 6, inp: { mherb_1: 1, feather: 5 }, out: { ink: 2 }, icon: "ink" }),
    ITEMS.healing_salve || item("healing_salve", "Healing Salve", 260, { cat: "food", kind: "potion", tint: "#e8a0b0", heal: 20 }),
    has({ mherb_1: 1, ruby_dust: 1, vial_of_water: 1 }) &&
      mkA({
        id: "h_salve",
        st: "herb",
        name: "Healing Salve",
        _L: 85,
        hp: 10,
        inp: { vial_of_water: 1, mherb_1: 3, ruby_dust: 1 },
        out: { healing_salve: 1 },
        icon: "healing_salve",
      }));
  const t = [
    ["ring_of_protection", "Ring of Protection", 30, { silver_ring: 1, ink: 1, spirit_essence: 5 }, "ring", { def: 4 }, "#d8dce8"],
    ["ring_of_the_mage", "Ring of the Mage", 40, { sapphire_ring: 1, ink: 1, sapphire_dust: 2 }, "ring", { matk: 7, mdmg: 2 }, "#3a5ae8"],
    ["ring_of_the_hunter", "Ring of the Hunter", 52, { emerald_ring: 1, ink: 1, emerald_dust: 2 }, "ring", { ratk: 7, rstr: 2 }, "#3ac85a"],
    ["ring_of_might", "Ring of Might", 64, { ruby_ring: 1, ink: 2, ruby_dust: 2 }, "ring", { str: 7, atk: 2 }, "#e0303a"],
    [
      "necklace_of_warding",
      "Necklace of Warding",
      76,
      { gold_necklace: 1, ink: 2, diamond_dust: 2 },
      "neck",
      { def: 8, atk: 3 },
      "#f0e8a0",
    ],
    ["blazing_amulet", "Blazing Amulet", 88, { amulet_of_strength: 1, ink: 3, ruby_dust: 3 }, "neck", { str: 15, atk: 4 }, "#ff6a2a"],
  ];
  for (const [e, n, a, i, r, _, s] of t) {
    if (!has(i)) continue;
    ITEMS[e] ||
      item(e, n, Math.round(1.6 * Object.entries(i).reduce((e, [t, n]) => e + (ITEMS[t]?.value || 10) * n, 0)), {
        cat: "gear",
        slot: r,
        atk: 0,
        str: 0,
        def: 0,
        req: null,
        rare: !1,
        kind: "ring" === r ? "ring" : "amulet",
        tint: s,
        ..._,
      });
    const t = { ring_of_the_mage: [1, 24], ring_of_the_hunter: [1, 31], ring_of_might: [1, 38], blazing_amulet: [2, 52] }[e] || [0, a];
    mkA({ id: `gl_${e}`, st: "runealtar", name: `Enchant ${n}`, _L: t[1], _s: t[0], hp: 10, inp: i, out: { [e]: 1 }, icon: e });
    try {
      (SOURCES[e] ||= []).push(`Glyphcraft ${a}`);
    } catch (e) {}
  }
  ITEMS.gstaff_1 &&
    ITEMS.diamond_dust &&
    (ITEMS.runed_staff ||
      item("runed_staff", "Runed Staff", 4e3, {
        ...ITEMS.gstaff_1,
        id: "runed_staff",
        name: "Runed Staff",
        matk: 14,
        mdmg: 4,
        tint: "#5a3a8a",
        value: 4e3,
      }),
    delete ITEMS.runed_staff._star,
    (ITEMS.runed_staff.req = { magic: 10 }),
    (ITEMS.runed_staff._req = { magic: 10 }),
    mkA({
      id: "gl_runed_staff",
      st: "runealtar",
      name: "Runed Staff",
      _L: 95,
      hp: 12,
      inp: { gstaff_1: 1, ink: 3, diamond_dust: 3 },
      out: { runed_staff: 1 },
      icon: "runed_staff",
    }));
}
try {
  (applyStars(), recalc());
} catch (e) {}
//# sourceURL=ext142u.js
