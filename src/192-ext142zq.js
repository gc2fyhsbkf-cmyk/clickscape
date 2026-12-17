"use strict";
const TM_BASE = { easy: 3, medium: 4, hard: 5, elite: 6, master: 8 },
  TM_GEAR = { easy: 0.1, medium: 0.14, hard: 0.18, elite: 0.24, master: 0.3 },
  TM_TOOL = { easy: 0.06, medium: 0.08, hard: 0.11, elite: 0.14, master: 0.18 },
  tmTier = (t) => Math.max(1, Math.min(ltTop(), (TM_BASE[t] || 3) + 1.5 * tcount()));
for (const t in TM_UNIQ) TM_UNIQ[t] *= 1.25;
function tmNames() {
  const t = tcount();
  for (const e of Object.keys(CLUE_TIERS)) {
    const a = ITEMS["clue_" + e],
      n = ITEMS["casket_" + e],
      o = tmTier(e),
      r = T2METAL[Math.round(o)],
      c = ITEMS[`${r}_platebody`]?.name?.replace(/ Platebody$/, "") || r;
    (a &&
      ((a.name = `Treasure map (${e}${t ? " +" + t : ""})`),
      (a.desc = `Loot tier ${fmtD(o)} (${c}): bars, a chance of ${c} gear or a tool, and coins to match. Each Transcendence lifts every map.`)),
      n && (n.name = `Treasure chest (${e}${t ? " +" + t : ""})`));
  }
}
((rollCasket = ((t) =>
  function (e) {
    const a = S.coins,
      n = t.apply(this, arguments);
    try {
      const t = tmTier(e),
        n = Math.round(t),
        o = t - (TM_BASE[e] || 3),
        r = {},
        give = (t, e) => {
          ITEMS[t] && e > 0 && (r[t] = (r[t] || 0) + e);
        },
        c = S.coins - a;
      c > 0 && o > 0 && gainCoins(Math.round(c * (Math.pow(2.2, o) - 1)));
      const s = T2METAL[Math.min(n, 18)] || "bronze",
        T = ITEMS[`${s}_bar`] ? `${s}_bar` : ITEMS[`${T2METAL[n - 1]}_bar`] ? `${T2METAL[n - 1]}_bar` : null;
      T && give(T, randInt(3, 8) * (1 + Object.keys(TM_BASE).indexOf(e)));
      const m = LT_POOL[n] || LT_POOL[n - 1];
      if (m && Math.random() < (TM_GEAR[e] || 0.1)) {
        const t = [...m.melee, ...m.ranged, ...m.magic];
        t.length && give(t[randInt(0, t.length - 1)], 1);
      }
      if (Math.random() < (TM_TOOL[e] || 0.06)) {
        const t = Math.max(0, Math.min(17, n - 1)),
          e = ["pickaxe", "hatchet", "rod", ...TOOLS2.map((t) => t[0])],
          a = e[randInt(0, e.length - 1)];
        give(ITEMS[`gt_${a}_${t}`] ? `gt_${a}_${t}` : `mt_${a}_${t}`, 1);
      }
      for (const t in r) {
        (((ITEMS[t].value || 0) >= 1e6 || ITEMS[t].slot) && "function" == typeof rareGet && ITEMS[t].slot
          ? rareGet(t, r[t], "drop")
          : add(t, r[t]),
          logItem(t, r[t]));
      }
    } catch (t) {
      console.warn("tm loot", t);
    }
    return n;
  })(rollCasket)),
  (gearBoot = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        tmNames();
      } catch (t) {}
      return e;
    })(gearBoot)),
  (tdApply = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        tmNames();
      } catch (t) {}
      return e;
    })(tdApply)));
try {
  tmNames();
} catch (t) {}
//# sourceURL=ext142zq.js
