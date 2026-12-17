"use strict";
const FILL_MIN = 0.8,
  FILL_SKIP = new Set(["field", "pasture"]),
  rootOf = (t) => (t && (VAR_OF[t.id] ? ACTIONS[VAR_OF[t.id]] : t)) || t,
  multOf = (t, e) => {
    if (!t || !e || t === e) return 1;
    let n = null;
    for (const l of ["out", "inp"]) {
      const i = t[l] || {},
        o = e[l] || {};
      if (Object.keys(i).length !== Object.keys(o).length) return null;
      for (const t in o) {
        if (!(t in i)) return null;
        const e = i[t] / o[t];
        if (!Number.isInteger(e) || (null != n && e !== n)) return null;
        n = e;
      }
    }
    return n;
  },
  scaleQ2 = (t, e) => (t ? Object.fromEntries(Object.entries(t).map(([t, n]) => [t, n * e])) : t),
  fillRate = (t, e) => (XPC_BEST?.[Math.min(14, t)]?.[e] || xpTierRate(Math.min(14, t), e)) / 60 / XPTR.P;
for (const [t, e] of Object.entries(VARS)) {
  const n = ACTIONS[t];
  if (!n) continue;
  let l = 2;
  for (const t of [...e].sort((t, e) => (ACTIONS[t]?._L ?? 0) - (ACTIONS[e]?._L ?? 0))) {
    const e = ACTIONS[t],
      i = multOf(e, n);
    if (e && i && !(i < 2)) {
      if (i !== l) {
        const t = l / i;
        ((e.inp = scaleQ2(e.inp, t)),
          (e.out = scaleQ2(e.out, t)),
          (e.hp = Math.max(1, Math.round(e.hp * t))),
          (e.xp = Math.round(e.xp * t * 10) / 10),
          e.base &&
            ((e.base.inp = scaleQ2(e.base.inp, t)),
            (e.base.hp = Math.round((e.base.hp || e.hp) * t)),
            (e.base.xp = Math.round((e.base.xp || e.xp) * t))),
          (e.name = e.name.replace(/×\d+$/, `×${l}`)));
      }
      l++;
    }
  }
}
ladBuild = function () {
  ((LAD = {}), (LAD_N = Object.keys(ACTIONS).length), (LAD_K = ladKey()));
  for (const t of Object.values(ACTIONS)) {
    if (!t || t.fill || t.retired || t.star || t.crate || "number" != typeof t._L || null == t._s) continue;
    const e = STATIONS[t.st]?.skill;
    if (!e || PACE_CB.has(e)) continue;
    if (t._L > (MAX_LVL[e] || 99)) continue;
    const n = (LAD[e] ||= {}),
      l = (n[t._s] ||= { lo: 1 / 0, hi: -1 / 0 });
    ((l.lo = Math.min(l.lo, t._L)), (l.hi = Math.max(l.hi, t._L)));
  }
};
const FILL_WORDS = [
    "Rich",
    "Richer",
    "Lavish",
    "Bountiful",
    "Teeming",
    "Abundant",
    "Plentiful",
    "Overflowing",
    "Legendary",
    "Mythic",
    "Divine",
    "Endless",
  ],
  FILL_FROM = 10,
  FILL_WAIT = 5;
let FILL_N = 0,
  FILL_LOG = [];
function fillClear() {
  for (const t of Object.keys(ACTIONS)) {
    const e = ACTIONS[t];
    if (!e?.fill) continue;
    delete ACTIONS[t];
    const n = STATION_ACTIONS[e.st],
      l = n ? n.indexOf(e) : -1;
    l >= 0 && n.splice(l, 1);
    const i = VAR_OF[t];
    (delete VAR_OF[t], i && VARS[i] && ((VARS[i] = VARS[i].filter((e) => e !== t)), VARS[i].length || delete VARS[i]));
  }
  ((FILL_N = 0), (FILL_LOG = []));
}
function fillBuild() {
  if ((fillClear(), "function" == typeof tcount && tcount())) return;
  try {
    if (/[?&]nofill\b/.test(location.search)) return;
  } catch (t) {}
  const t = "function" == typeof tdCap ? tdCap() : 99,
    usable = (e, n) =>
      e &&
      !e.retired &&
      !e.star &&
      !e.crate &&
      e.xp > 0 &&
      e.hp > 0 &&
      "number" == typeof e._L &&
      null != e._s &&
      e._s <= n &&
      e._L <= t &&
      !FILL_SKIP.has(e.st);
  let e = 0;
  for (const n of Object.values(ACTIONS))
    n &&
      !n.retired &&
      !n.star &&
      "number" == typeof n._s &&
      "number" == typeof n._L &&
      n._L <= t &&
      STATIONS[n.st] &&
      !PACE_CB.has(STATIONS[n.st].skill) &&
      (e = Math.max(e, n._s));
  e = Math.min(10, e);
  for (const n of SKILL_ORDER) {
    if (PACE_CB.has(n)) continue;
    const l = (SKILL_STATIONS[n] || []).filter((t) => STATIONS[t] && !FILL_SKIP.has(t));
    if (l.length)
      for (let i = 0; i <= e; i++) {
        const e = l.flatMap((t) => STATION_ACTIONS[t] || []).filter((t) => usable(t, i));
        if (!e.length) continue;
        const o = new Map(e.map((t) => [t, ladderL(t, i)])),
          bestAt = (t, n) => {
            let l = null,
              i = 0;
            for (const s of e)
              if ((!n || !s.fill) && (o.get(s) ?? s._L) <= t) {
                const t = s.xp / s.hp;
                t > i && ((i = t), (l = s));
              }
            return [l, i];
          },
          s = Math.min(99, t);
        for (let t = 10; t <= s; t++) {
          const [l, r] = bestAt(t);
          if (!l || r >= 0.8 * fillRate(i, t)) continue;
          let f = !1;
          for (let e = 1; e < 5 && t + e <= s; e++) {
            const [, n] = bestAt(t + e, !0);
            if (n >= 0.8 * fillRate(i, t + e)) {
              f = !0;
              break;
            }
          }
          if (f) continue;
          const a = rootOf(l),
            c = [a, ...(VARS[a.id] || []).map((t) => ACTIONS[t]).filter(Boolean)],
            u = "fish" === a.st || "thieve" === a.st || !!a.spot || !!a.thieve,
            p = c.map((t) => multOf(t, a)).filter(Boolean),
            h = p.length ? Math.max(...p) + 1 : 2,
            L = c.filter((t) => t.fill).length,
            _ = { ...(u ? l : a) };
          for (const t of ["_lock", "_req", "hpOld", "xpOld", "base", "_spread", "_s0", "_g", "fluxed", "bonus"]) delete _[t];
          if (((_.id = `fill_${a.id}_${i}_${t}`), ACTIONS[_.id])) continue;
          ((_.lvl = t), (_._E = t), (_._L = t), (_._s = i), (_.fill = !0), (_.variantOf = a.id));
          const d = (a.name.match(/^(\p{Extended_Pictographic}️?\s*)/u) || [""])[0],
            O = a.name.slice(d.length).replace(/\s×\d+$/, "");
          (u
            ? ((_.hp = l.hp),
              (_.name = `${d}${FILL_WORDS[Math.min(L, FILL_WORDS.length - 1)]} ${O.replace(/^(Busy|Crowded|Guarded|Royal|Rich|Richer|Lavish|Lush|Bountiful|Teeming) /, "")}`),
              _.spot && (_.spot = _.spot.map((t) => t.slice())))
            : ((_.inp = scaleQ2(a.inp, h)),
              (_.out = scaleQ2(a.out, h)),
              (_.hp = a.hp * h),
              (_.name =
                a.inp && Object.keys(a.inp).length ? `${d}${O} ×${h}` : `${d}${FILL_WORDS[Math.min(h - 2, FILL_WORDS.length - 1)]} ${O}`)),
            (_.xp = Math.max(1, Math.round(fillRate(i, t) * _.hp * 10) / 10)),
            _.thieve && (_.thieve = { ..._.thieve, xp: _.xp }),
            A7(_),
            (VAR_OF[_.id] = a.id),
            (VARS[a.id] ||= []).push(_.id),
            e.push(_),
            o.set(_, t),
            FILL_N++,
            FILL_LOG.push([n, i, t, _.name, Math.round((r / fillRate(i, t)) * 100)]));
        }
      }
  }
  for (const t in VARS)
    VARS[t].sort((t, e) => (ACTIONS[t]?._s ?? 0) - (ACTIONS[e]?._s ?? 0) || (ACTIONS[t]?._L ?? 0) - (ACTIONS[e]?._L ?? 0));
  LAD_K = null;
}
((ladderL = ((t) =>
  function (e, n) {
    return e?.fill ? e._L : t.apply(this, arguments);
  })(ladderL)),
  (xpcBestTable = ((t) =>
    function () {
      const e = Object.values(ACTIONS).filter((t) => t?.fill && !t.retired);
      for (const t of e) t.retired = !0;
      try {
        return t.apply(this, arguments);
      } finally {
        for (const t of e) delete t.retired;
      }
    })(xpcBestTable)),
  (tdLayout = ((t) =>
    function () {
      return (fillClear(), t.apply(this, arguments));
    })(tdLayout)));
const fillAfter = (t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      (fillBuild(), console.log("v11.34 rich tiers added:", FILL_N));
    } catch (t) {
      console.warn("fill", t);
    }
    return e;
  };
((xpcBuild = fillAfter(xpcBuild)), "function" == typeof xpcBuildTD && (xpcBuildTD = fillAfter(xpcBuildTD)));
//# sourceURL=ext142zzl.js
