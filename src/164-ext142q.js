"use strict";
{
  const val = (e) => Object.entries(e).reduce((e, [r, a]) => e + (ITEMS[r]?.value || 10) * a, 0),
    jewel = (e, r, a, d, _, i) => {
      ITEMS[e] ||
        item(e, r, Math.round(1.5 * val(_)), {
          cat: "gear",
          slot: a,
          atk: 0,
          str: 0,
          def: 0,
          req: null,
          rare: !1,
          kind: "ring" === a ? "ring" : "amulet",
          tint: i,
          ...d,
        });
    },
    act = (e) => {
      if (ACTIONS[e.id]) return ACTIONS[e.id];
      const r = A7({ st: "craft", xp: 10, hp: 4, icon: Object.keys(e.out)[0], ...e, lvl: e._L, _E: e._L, _s: e._s || 0 });
      return ((r._L = e._L), (r._s = e._s || 0), (r._E = e._L), r);
    },
    varOf = (e, r) => {
      ((VAR_OF[r.id] = e),
        (VARS[e] ||= []).includes(r.id) || VARS[e].push(r.id),
        VARS[e].sort((e, r) => ACTIONS[e]._s - ACTIONS[r]._s || ACTIONS[e]._L - ACTIONS[r]._L));
    };
  (jewel("silver_ring", "Silver Ring", "ring", { def: 1 }, { silver_bar: 1 }, "#c8ccd4"),
    jewel("silver_necklace", "Silver Necklace", "neck", { def: 2 }, { silver_bar: 2 }, "#c8ccd4"),
    jewel("sapphire_ring", "Sapphire Ring", "ring", { matk: 3 }, { gold_bar: 1, cut_sapphire: 1 }, "#2a4ad8"),
    jewel("gold_ring", "Gold Ring", "ring", { atk: 2 }, { gold_bar: 1 }, "#e8c040"),
    jewel("emerald_ring", "Emerald Ring", "ring", { ratk: 3 }, { gold_bar: 1, cut_emerald: 1 }, "#2ab84a"),
    jewel("ruby_ring", "Ruby Ring", "ring", { str: 3 }, { gold_bar: 1, cut_ruby: 1 }, "#d0202a"),
    jewel("gold_necklace", "Gold Necklace", "neck", { atk: 3, def: 1 }, { gold_bar: 2 }, "#e8c040"),
    !ITEMS.studded_body &&
      ITEMS.leather_body &&
      item("studded_body", "Studded Body", 160, {
        ...ITEMS.leather_body,
        id: "studded_body",
        name: "Studded Body",
        value: 160,
        def: 18,
        ratk: 14,
        tint: "#7a5a3a",
        req: { defence: 10, ranged: 10 },
      }),
    !ITEMS.studded_chaps &&
      ITEMS.leather_chaps &&
      item("studded_chaps", "Studded Chaps", 130, {
        ...ITEMS.leather_chaps,
        id: "studded_chaps",
        name: "Studded Chaps",
        value: 130,
        def: 12,
        ratk: 8,
        tint: "#7a5a3a",
        req: { defence: 10, ranged: 10 },
      }),
    act({ id: "cr_silver_ring", name: "Silver Ring", _L: 20, inp: { silver_bar: 1 }, out: { silver_ring: 1 } }),
    act({ id: "cr_silver_necklace", name: "Silver Necklace", _L: 28, inp: { silver_bar: 2 }, out: { silver_necklace: 1 } }),
    act({ id: "cr_sapphire_ring", name: "Sapphire Ring", _L: 30, inp: { gold_bar: 1, cut_sapphire: 1 }, out: { sapphire_ring: 1 } }),
    act({ id: "cr_gold_ring", name: "Gold Ring", _L: 38, inp: { gold_bar: 1 }, out: { gold_ring: 1 } }),
    act({ id: "cr_emerald_ring", name: "Emerald Ring", _L: 40, inp: { gold_bar: 1, cut_emerald: 1 }, out: { emerald_ring: 1 } }),
    act({ id: "cr_ruby_ring", name: "Ruby Ring", _L: 50, inp: { gold_bar: 1, cut_ruby: 1 }, out: { ruby_ring: 1 } }),
    act({ id: "cr_gold_necklace", name: "Gold Necklace", _L: 58, inp: { gold_bar: 2 }, out: { gold_necklace: 1 } }),
    act({ id: "cr_studded_body", name: "Studded Body", _L: 40, inp: { leather: 3, steel_bar: 1 }, out: { studded_body: 1 } }),
    act({ id: "cr_studded_chaps", name: "Studded Chaps", _L: 48, inp: { leather: 2, steel_bar: 1 }, out: { studded_chaps: 1 } }));
  for (const [e, r, a] of [
    ["cr_sapphire_ring", 1, 22],
    ["cr_emerald_ring", 1, 29],
    ["cr_ruby_ring", 1, 36],
  ]) {
    const d = ACTIONS[e];
    d && ((d._s = r), (d._L = a), (d._E = a));
  }
  const e = ACTIONS.cr_bowstring;
  (e &&
    [
      [30, 2],
      [50, 3],
      [70, 4],
    ].forEach(([r, a], d) => {
      const _ = act({
        ...e,
        id: `cr_bowstring_b${d + 1}`,
        name: `Spin Bowstring ×${a}`,
        _L: r,
        inp: scaleQ(e.inp, a),
        out: scaleQ(e.out, a),
        hp: e.hp * a,
      });
      (delete _.variantOf, (_.variantOf = "cr_bowstring"), varOf("cr_bowstring", _));
    }),
    [
      [65, 2],
      [78, 3],
      [90, 4],
    ].forEach(([e, r], a) => {
      const d = act({ id: `cr_gold_ring_b${a + 1}`, name: `Gold Ring ×${r}`, _L: e, inp: { gold_bar: r }, out: { gold_ring: r } });
      ((d.variantOf = "cr_gold_ring"), varOf("cr_gold_ring", d));
    }));
  {
    const e = act({
      id: "cr_leather_vat",
      name: "Tannery Vat",
      _L: 10,
      _s: 1,
      inp: { cowhide: 5 },
      out: { leather: 5 },
      bonus: [["leather", 0.1, 1]],
    });
    ((e.variantOf = "cr_leather"), varOf("cr_leather", e));
  }
  for (const e of ["sapphire", "emerald", "ruby"]) {
    const r = `cr_cut_${e}`;
    if (!ACTIONS[r]) continue;
    const a = act({
      id: `cr_wheel_${e}`,
      name: `Gem Wheel: ${ITEMS["cut_" + e]?.name || e}`,
      _L: ACTIONS[r]._L + 5,
      _s: 2,
      inp: { [e]: 1 },
      out: { ["cut_" + e]: 1 },
      bonus: [["cut_" + e, 0.15, 1]],
    });
    ((a.variantOf = r), varOf(r, a));
  }
  try {
    ((SOURCES.studded_body ||= []).push("Crafting 40 (leather + steel bar)"),
      (SOURCES.studded_chaps ||= []).push("Crafting 48 (leather + steel bar)"));
  } catch (e) {}
}
try {
  (applyStars(), recalc());
} catch (e) {}
//# sourceURL=ext142q.js
