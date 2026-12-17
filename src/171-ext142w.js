"use strict";
let LAD = null,
  LAD_N = 0,
  LAD_K = "",
  LADK_T = -1e9,
  LADK_V = "";
const ladKey = () => {
  const t = performance.now();
  return (
    (globalThis.__ladDirty || t - LADK_T > 250) &&
      ((globalThis.__ladDirty = !1),
      (LADK_T = t),
      (LADK_V = Object.keys(ACTIONS).length + "|" + ("function" == typeof capBonus ? capBonus() : 0))),
    LADK_V
  );
};
function ladBuild() {
  ((LAD = {}), (LAD_N = Object.keys(ACTIONS).length), (LAD_K = ladKey()));
  for (const t of Object.values(ACTIONS)) {
    if (!t || t.retired || t.star || t.crate || "number" != typeof t._L || null == t._s) continue;
    const n = STATIONS[t.st]?.skill;
    if (!n || PACE_CB.has(n)) continue;
    if (t._L > (MAX_LVL[n] || 99)) continue;
    const l = (LAD[n] ||= {}),
      e = (l[t._s] ||= { lo: 1 / 0, hi: -1 / 0 });
    ((e.lo = Math.min(e.lo, t._L)), (e.hi = Math.max(e.hi, t._L)));
  }
}
function ladderL(t, n) {
  if (!t || "number" != typeof t._L || null == t._s) return t?._L ?? 1;
  const l = t._s;
  if (!n || l > n) return t._L;
  const e = STATIONS[t.st]?.skill;
  if (t._L > (MAX_LVL[e] || 99)) return t._L;
  (LAD && LAD_K === ladKey()) || ladBuild();
  const o = LAD[e]?.[l];
  if (!o) return t._L;
  const r = Math.min(10, Math.floor(75 / n));
  let a, c;
  l === n ? ((a = 86), (c = 98)) : l >= 1 ? ((c = 85 - r * (n - 1 - l)), (a = c - r + 1)) : ((a = 1), (c = 85 - r * (n - 1)));
  const i = o.hi > o.lo ? (t._L - o.lo) / (o.hi - o.lo) : 0;
  return Math.max(1, Math.min(99, Math.round(a + i * (c - a))));
}
applyStars = ((t) =>
  function () {
    const n = t.apply(this, arguments);
    try {
      for (const t of Object.values(ACTIONS)) {
        if (!t || t._lock || t.retired || t.star || t.crate || "number" != typeof t._L || null == t._s || "number" != typeof t.lvl)
          continue;
        const n = STATIONS[t.st]?.skill;
        if (!n || PACE_CB.has(n)) continue;
        const l = rankOf(n);
        l && (t.lvl = ladderL(t, l));
      }
    } catch (t) {}
    return n;
  })(applyStars);
try {
  (applyStars(), recalc());
} catch (t) {}
//# sourceURL=ext142w.js
