"use strict";
((ITEM_ART.raw_perch = { v: 1 }),
  (() => {
    for (const m of MONSTERS)
      if (
        m?.sr &&
        m.resist &&
        !m.boss &&
        ["melee", "ranged", "magic"].includes(m.resist) &&
        ((m.sr[m.resist] = "immune" === m.resistK ? "I" : "R"),
        !["melee", "ranged", "magic"].some((k) => "N" === m.sr[k] || "W" === m.sr[k]))
      ) {
        const k = ["melee", "ranged", "magic"].find((x) => x !== m.resist);
        m.sr[k] = "N";
      }
  })(),
  item("fragile_gem", "Fragile Gem", 12, { cat: "misc", desc: "Too cracked to cut. Dark Magic can transmute it." }),
  (ITEM_ART.fragile_gem = { v: 1 }),
  (() => {
    const a = ACTIONS.m_gem_rock;
    a && ((a.out = { fragile_gem: 1 }), (a.icon = "fragile_gem"));
  })(),
  (doYield = ((o) =>
    function (st, a, n) {
      const r = o.apply(this, arguments);
      try {
        if (r > 0 && "m_gem_rock" === a?.id) {
          const P = Math.min(100, profLvl(a) || 0);
          for (let i = 0; i < r; i++)
            (Math.random() < 0.02 + 0.0013 * P && (add("emerald", 1), logItem("emerald", 1)),
              P >= 40 && Math.random() < 0.005 + 0.001 * (P - 40) && (add("sapphire", 1), logItem("sapphire", 1)));
        }
      } catch (e) {}
      return r;
    })(doYield)),
  (thChances = ((o) =>
    function (a) {
      const L = o.apply(this, arguments);
      if (!L.length) return L;
      const w = L.map((e) => e.pick * e.per),
        W = w.reduce((x, y) => x + y, 0) || 1;
      return L.map((e, i) => ({ ...e, pick: w[i] / W, per: 1 }));
    })(thChances)),
  (rollOutfitPiece = function () {}),
  (outfitCount = function () {
    return 0;
  }),
  (roguePanel = function () {
    return "";
  }),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        M.rogue = 0;
      } catch (e) {}
      return r;
    })(recalc)));
try {
  for (let i = CLOG.length - 1; i >= 0; i--)
    ("rogue" === CLOG[i]?.id || (CLOG[i]?.items || []).some((x) => ITEMS[x]?.outfit)) && CLOG.splice(i, 1);
} catch (e) {}
const FX_GONE = (id) => /^pot_(mend|spirit)_\d$/.test(id);
for (const a of Object.values(ACTIONS))
  if (a && Object.keys(a.out || {}).some(FX_GONE))
    try {
      Object.defineProperty(a, "retired", { get: () => !0, set() {}, configurable: !0 });
    } catch (e) {}
for (const id of Object.keys(ITEMS)) FX_GONE(id) && ((ITEMS[id].cat = "herb"), delete ITEMS[id].heal);
function fx17Mig() {
  if (!S || S.fx17) return;
  S.fx17 = 1;
  const isOut = (id) => !!ITEMS[id]?.outfit || ("undefined" != typeof ROGUE && ROGUE.some((r) => r[0] === id)) || FX_GONE(id);
  let g = 0,
    n = 0;
  for (const [sl, id] of Object.entries(S.equip || {})) id && isOut(id) && ((S.equip[sl] = null), add(id, 1));
  for (const box of [S.bank, S.wardrobe, S.costumes].filter(Boolean))
    for (const id of Object.keys(box))
      isOut(id) && box[id] > 0 && ((g += box[id] * Math.max(50, ITEMS[id]?.value || 0)), (n += box[id]), delete box[id]);
  try {
    if (S.potBelt) for (const k in S.potBelt) FX_GONE(S.potBelt[k]) && (S.potBelt[k] = null);
  } catch (e) {}
  (S.combat?.food && FX_GONE(S.combat.food) && (S.combat.food = null),
    n &&
      ((S.coins += g),
      setTimeout(() => {
        try {
          toast(`👷 Skilling outfits and old brews are gone: sold ${fmt(n)} for 🪙${fmt(g)}.`, "pet", 7e3);
        } catch (e) {}
      }, 4e3)));
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      fx17Mig();
    } catch (e) {}
    return r;
  })(load);
try {
  fx17Mig();
} catch (e) {}
chDraw = ((o) =>
  function () {
    try {
      if (!CHX().list.some((c) => "shed" === c.k)) {
        let best = null;
        for (const [sk] of AC_SHEDS) {
          if (0 !== (acShed(sk) ?? -1) + 1 || !AC_TIERS[sk]?.[0]) continue;
          let wk = 0;
          try {
            for (const st of Object.keys(STATIONS)) STATIONS[st].skill === sk && (wk += S.workers?.[st] || 0);
          } catch (e) {}
          wk > 0 && (!best || wk > best[1]) && (best = [sk, wk]);
        }
        if (best) return { k: "shed", id: best[0], n: 0, w: 9 };
      }
    } catch (e) {}
    return o.apply(this, arguments);
  })(chDraw);
//# sourceURL=fixes17.js
