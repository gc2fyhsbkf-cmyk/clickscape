const TT_UP = 1.3,
  TT_DOWN = 0.75,
  ttCap = (r) => Math.pow(2, r / 3),
  TT_LAD = {};
function ttLadder(slot) {
  if (TT_LAD[slot]) return TT_LAD[slot];
  const m = {};
  for (const t of TOOL_LADDER[slot] || []) {
    if (!t || t.cosmetic || "basic_rod" === t.id) continue;
    const r = toolRank(t.id);
    if (r < 0) continue;
    let s = 0;
    try {
      s = itemStar(t) || 0;
    } catch (e) {}
    const L = (t._req && Object.values(t._req)[0]) || (t.req && Object.values(t.req)[0]) || 1,
      k = 1e3 * s + Math.min(L, 999);
    (null == m[r] || k < m[r]) && (m[r] = k);
  }
  return (TT_LAD[slot] = Object.entries(m)
    .map(([r, k]) => [+r, k])
    .sort((a, b) => a[0] - b[0]));
}
function ttTier(a, slot) {
  if (!a || !slot) return 0;
  const k = 1e3 * (a._s0 ?? a._s ?? 0) + Math.min(a.lvl < 9999 ? a.lvl : (a._L ?? 1), 999);
  let t = 0;
  for (const [r, kk] of ttLadder(slot)) kk <= k && (t = Math.max(t, r));
  return t;
}
function ttGap(rank, tier) {
  const d = Math.max(0, rank) - tier;
  return d < 0 ? Math.pow(0.75, -d) : Math.min(Math.pow(1.3, d), Math.max(1, ttCap(Math.max(0, rank))));
}
const TT_YOU = 2,
  TT_H0 = 6,
  ttYou = (rank, tier) => Math.pow(2, Math.max(0, rank) - tier),
  ttRank = (id) => (id && ITEMS[id] ? Math.max(0, toolRank(id)) : 0);
function ttFor(st) {
  const slot = STATIONS[st]?.tool,
    a = ACTIONS[S?.target?.[st]];
  if (!slot || !a) return null;
  const sk = STATIONS[st].skill,
    tier = ttTier(a, slot),
    crewId = "function" == typeof uxCrewTool ? uxCrewTool(sk) : null,
    dur = /^hx_[gf]_/.test(a.id || "") ? 1 : (a.hp || 6) / 6; // v14.80: house trophies are crew work; a tap there is a plain tap
  return { tier: tier, you: ttYou(ttRank(S.equip?.[slot]), tier) * dur, crew: ttGap(ttRank(crewId), tier) };
}
((recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (!M?.rate || !S?.target) return r;
      M._tt = {};
      for (const st of STATION_ORDER) {
        const g = ttFor(st);
        ((M._tt[st] = S.target[st]), g && (M.tap[st] && (M.tap[st] *= g.you), M.rate[st] && (M.rate[st] *= g.crew)));
      }
    } catch (e) {
      console.warn("tooltier", e);
    }
    return r;
  })(recalc)),
  (produce = ((o) =>
    function (st) {
      try {
        M?._tt && STATIONS[st]?.tool && S.target[st] !== M._tt[st] && recalc();
      } catch (e) {}
      return o.apply(this, arguments);
    })(produce)));
try {
  recalc();
} catch (e) {}
//# sourceURL=tooltier.js
