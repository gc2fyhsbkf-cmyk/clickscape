"use strict";
const SPOW = { min: 0.01, max: 1e9 },
  skPow = (t) => Math.max(1, ...(SKILL_STATIONS[t] || []).map((t) => M.rate?.[t] || 0));
function spowTake(t) {
  const n = rankOf(t);
  n && ((S.starPow ||= {})[t] = { r: n, p: skPow(t) });
}
function spowRatio(t, n) {
  const r = S?.starPow?.[t];
  if (!r || r.r !== n) return 1;
  const a = 4.2 * xpcPow(n, 1);
  return Math.max(SPOW.min, Math.min(SPOW.max, r.p / Math.max(1, a)));
}
function spowMigrate() {
  if (!S?.rank) return;
  let t = 0;
  for (const n of SKILL_ORDER) !PACE_CB.has(n) && rankOf(n) && S.starPow?.[n]?.r !== rankOf(n) && (spowTake(n), t++);
  if (t)
    try {
      paceApply();
    } catch (t) {}
}
((paceApply = ((t) =>
  function () {
    try {
      if (!(REFK_BUSY || ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on)))
        for (const t of SKILL_ORDER) !PACE_CB.has(t) && rankOf(t) && refKit(t, rankOf(t));
    } catch (t) {}
    t.apply(this, arguments);
    try {
      for (const t of SKILL_ORDER)
        if (!PACE_CB.has(t) && KT[t]) {
          const n = rankOf(t);
          n && (KT[t] = KT[t].map((r, a) => (a === n ? r / spowRatio(t, n) : r)));
        }
    } catch (t) {}
  })(paceApply)),
  (skAscend = ((t) =>
    function (n, r) {
      const a = t.apply(this, arguments);
      if (a)
        try {
          (recalc(), spowTake(n), paceApply());
        } catch (t) {}
      return a;
    })(skAscend)));
const SPOW_GROW = 3,
  SPOW_DAMP = 0;
gainXP = ((t) =>
  function (n, r) {
    try {
      if (!PACE_CB.has(n) && S?.xp && n in S.xp) {
        const t = rankOf(n),
          a = S.starPow?.[n];
        if (t && a && a.r === t && a.p > 0) {
          const t = skPow(n),
            o = 3 * a.p;
          t > o && (r *= Math.pow(o / t, 0));
        }
      }
    } catch (t) {}
    return t.call(this, n, r);
  })(gainXP);
const REFK_TD = [1, 1.26, 0.65, 0.56, 0.55, 0.56, 0.45, 0.36, 0.29, 0.35, 0.17, 0.15, 0.16],
  REFK_CAL = [1, 1.02, 1.43, 1.36, 1.41, 1.51, 1.76, 2.48, 2.99, 2.54, 5.3, 5.6, 5.86],
  REFK_ST = {},
  REFK = {},
  REFK_BUDGET = (t) => 2e6 * Math.pow(6, t);
let REFK_BUSY = !1;
function refKit(t, n) {
  const r = t + "|" + n + "|" + tcount();
  if (REFK[r]) return REFK[r];
  if (REFK_BUSY) return 0;
  if ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on) return 0;
  const a = S,
    o = OFF;
  let s = 0,
    c = {};
  ((REFK_BUSY = !0), (OFF = !0));
  const e = {};
  for (const t in KT) e[t] = KT[t].slice();
  const i = PACE_KEY;
  try {
    ((S = newState({})),
      (S.rank ||= {}),
      (S.upgrades ||= {}),
      (S.workers ||= {}),
      (S.equip ||= {}),
      a.trans?.count && (S.trans = { count: a.trans.count, shards: 0, perks: {} }),
      (S.rank[t] = n));
    for (const t of SKILL_ORDER) S.xp[t] = xpT(t)[99];
    (refreshLevels(), applyCaps(), applyStars());
    for (const r of UPGRADES)
      (!r.req?.skill || r.req.skill === t) && "guild_mastery5" !== r.id && r.cost <= REFK_BUDGET(n) && (S.upgrades[r.id] = 1);
    for (const r of SKILL_STATIONS[t] || []) {
      S.workers[r] = workerCap(r);
      const t = STATIONS[r].tool;
      if (t) {
        const r = Object.values(ITEMS)
          .filter((r) => r.slot === t && !r.cosmetic && !r.id.includes("__q") && itemStar(r) <= n)
          .sort((t, n) => (n.mult || 0) - (t.mult || 0))[0];
        r && (S.equip[t] = r.id);
      }
    }
    (recalc(), (c = {}));
    for (const n of SKILL_STATIONS[t] || []) c[n] = M.rate?.[n] || 0;
    s = Math.max(1, ...Object.values(c));
  } catch (t) {
    (console.warn("refKit", t), (s = 0));
  } finally {
    ((S = a), (OFF = o));
    for (const t in e) KT[t] = e[t];
    PACE_KEY = i;
    try {
      (refreshLevels(), applyCaps(), applyStars(), recalc());
    } catch (t) {}
    REFK_BUSY = !1;
  }
  return (s > 0 && ((REFK[r] = s), (REFK_ST[r] = c)), s || 1);
}
spowRatio = function (t, n) {
  if (REFK_BUSY || !n) return 1;
  const r = 4.2 * xpcPow(n, 1),
    a = refKit(t, n),
    o = REFK_CAL[Math.min(n, REFK_CAL.length - 1)] * (tcount() ? REFK_TD[Math.min(n, REFK_TD.length - 1)] : 1);
  return a > 0 ? Math.max(SPOW.min, Math.min(SPOW.max, a / Math.max(1, r) / o)) : 1;
};
//# sourceURL=ext142x.js
