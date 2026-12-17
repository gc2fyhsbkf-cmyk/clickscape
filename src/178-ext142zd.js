"use strict";
const DEEP = { st: { mine: ["⛏️ Deep", "💠 Motherlode"], forest: ["🌳 Old-growth", "🌲 Ancient"] }, out: [3, 5], hp: [2, 2.5] };
function deepVeins() {
  let t = 0;
  for (const e in DEEP.st) {
    const n = (STATION_ACTIONS[e] || []).filter((t) => t && !t.retired && !t.star && !t.crate && "number" == typeof t._L && null != t._s),
      o = n
        .filter(
          (t) =>
            !VAR_OF[t.id] &&
            !t.variantOf &&
            0 === t._s &&
            t.out &&
            Object.keys(t.out).length &&
            !(t.inp && Object.keys(t.inp).length) &&
            !V_EXCL.test(t.id) &&
            !/_deep\d$/.test(t.id),
        )
        .sort((t, e) => t._L - e._L),
      s = o.length;
    s &&
      o.forEach((o, r) =>
        [0, 1].forEach((c) => {
          const a = `${o.id}_deep${c + 1}`;
          if (ACTIONS[a]) return;
          const i = Math.min(10, (c ? 6 : 2) + Math.floor((4 * r) / s)),
            l = n.filter((t) => t._s === i && !VAR_OF[t.id] && !t.variantOf).map((t) => t._L),
            u = l.length
              ? Math.round(Math.min(...l) + (Math.max(...l) - Math.min(...l)) * (0.25 + (0.5 * r) / Math.max(1, s - 1)))
              : Math.min(98, o._L + 40),
            p = o.name.replace(/^(\p{Extended_Pictographic}️?\s*)/u, ""),
            f = { ...o };
          for (const t of ["_lock", "_req", "hpOld", "_spread"]) delete f[t];
          (Object.assign(f, {
            id: a,
            name: `${DEEP.st[e][c]} ${p.replace(/^(Rich|Richer)\s+/i, "")}`,
            out: Object.fromEntries(Object.entries(o.out).map(([t, e]) => [t, Math.max(1, Math.round(e * DEEP.out[c]))])),
            hp: Math.round(o.hp * DEEP.hp[c]),
            _s: i,
            _L: u,
            _E: u,
            lvl: u,
            variantOf: o.id,
            _spread: !0,
            _deep: c + 1,
          }),
            o.bonus && (f.bonus = o.bonus.map((t) => t.slice())),
            A7(f),
            (VAR_OF[a] = o.id),
            (VARS[o.id] ||= []).push(a),
            t++);
        }),
      );
  }
  for (const t in VARS)
    VARS[t].sort((t, e) => (ACTIONS[t]?._s ?? 0) - (ACTIONS[e]?._s ?? 0) || (ACTIONS[t]?._L ?? 0) - (ACTIONS[e]?._L ?? 0));
  return t;
}
let TDL = null;
const tdCap = () => 99 + capBonus();
function tdG(t) {
  const e = VAR_OF[t.id] || t.variantOf,
    n = (e && ACTIONS[e]) || t;
  return "number" == typeof n._L && n._L > 99 && (n._s0 ?? 0) >= 11 ? 10 + Math.ceil((n._L - 99) / 10) + (e ? rtTier(t.id) : 0) : t._s0;
}
function tdLayout() {
  for (const t of Object.values(ACTIONS)) t && null == t._s0 && "number" == typeof t._s && (t._s0 = t._s);
  const t = tcount();
  for (const t of METALS || []) null == t._s0 && "number" == typeof t._s && (t._s0 = t._s);
  if (!t) {
    for (const t of Object.values(ACTIONS)) t && null != t._s0 && ((t._s = t._s0), delete t._g);
    for (const t of METALS || []) null != t._s0 && (t._s = t._s0);
    return void (TDL = null);
  }
  const e = tdCap();
  TDL = { t: t, C: e, sk: {} };
  const n = {};
  for (const t of Object.values(ACTIONS)) {
    if (!t || t.retired || t.star || t.crate || "number" != typeof t._L || null == t._s0) continue;
    const e = STATIONS[t.st]?.skill;
    e && !PACE_CB.has(e) && ((t._g = tdG(t)), (n[e] ||= []).push(t));
  }
  for (const t in n) {
    const o = n[t],
      s = o.filter((t) => t._L <= e),
      r = Math.max(0, ...s.map((t) => t._g)),
      sOf = (t) => (t <= 0 ? 0 : r <= 10 ? Math.min(10, t) : Math.min(10, Math.floor((11 * t) / (r + 1)))),
      c = {};
    for (const t of o) {
      if (((t._s = sOf(t._g)), t._L > e)) continue;
      const n = (c[t._g] ||= { lo: 1 / 0, hi: -1 / 0 });
      ((n.lo = Math.min(n.lo, t._L)), (n.hi = Math.max(n.hi, t._L)));
    }
    TDL.sk[t] = {
      groups: Object.keys(c)
        .map(Number)
        .sort((t, e) => t - e)
        .map((t) => ({ g: t, s: sOf(t) })),
      band: c,
    };
  }
  for (const t of METALS || []) {
    if (null == t._s0) continue;
    const n = Object.values(ACTIONS).filter(
      (n) => n && !n.retired && null != n._g && (n.metal === t.id || n.id === "s_" + t.id) && n._L <= e,
    );
    t._s = n.length ? Math.min(...n.map((t) => t._s)) : t._s0;
  }
}
function ladderTD(t, e) {
  const n = STATIONS[t.st]?.skill,
    o = TDL?.sk?.[n],
    s = TDL.C;
  if (!o || t._L > s || null == t._g || t._s > e) return t._L;
  const r = o.groups.filter((t) => t.s <= e),
    c = r.length - 1,
    a = r.findIndex((e) => e.g === t._g);
  if (a < 0) return t._L;
  const i = c - a,
    l = s / 99,
    u = Math.round(85 * l);
  let p, f;
  if (0 === c) ((p = 1), (f = s - 1));
  else if (0 === i) ((p = u + 1), (f = s - 1));
  else {
    const t = Math.max(1, Math.floor(Math.min(10, Math.floor(75 / c)) * l));
    0 === a ? ((p = 1), (f = Math.max(2, u - t * (c - 1)))) : ((f = u - t * (i - 1)), (p = f - t + 1));
  }
  const _ = o.band[t._g],
    h = _ && _.hi > _.lo ? (t._L - _.lo) / (_.hi - _.lo) : 0;
  return Math.max(1, Math.min(s - 1, Math.round(p + h * (f - p))));
}
((ladderL = ((t) =>
  function (e, n) {
    return TDL && tcount() ? ladderTD(e, n || 0) : t.apply(this, arguments);
  })(ladderL)),
  (applyStars = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        if (TDL && tcount())
          for (const t of Object.values(ACTIONS)) {
            if (!t || t._lock || t.retired || t.star || t.crate || "number" != typeof t._L || null == t._g || "number" != typeof t.lvl)
              continue;
            const e = STATIONS[t.st]?.skill;
            e && !PACE_CB.has(e) && (t.lvl = ladderTD(t, rankOf(e)));
          }
        if (TDL && tcount())
          for (const t of METALS || []) {
            const e = Object.values(ACTIONS).filter(
              (e) => e && !e._lock && !e.retired && (e.metal === t.id || e.id === "s_" + t.id) && "number" == typeof e.lvl,
            );
            e.length && rankOf("smithing") >= (t._s ?? 0) && (t.lvl = Math.min(...e.map((t) => t.lvl)));
          }
      } catch (t) {}
      return e;
    })(applyStars)));
const TD_STAR_K = 1.9;
function xpcBuildTD() {
  const t = tdCap(),
    ell = (e) => 1 + ((e - 1) * (XPC_TOP - 1)) / (t - 1),
    Tm = (t) => Math.pow(XPC.grow, ell(t)),
    e = {};
  for (const n of Object.values(ACTIONS)) {
    if (!n || n.retired || n.star || n.crate || "number" != typeof n._L || n._L > t || null == n._g || !(n.hp > 0) || !(n.xp > 0)) continue;
    const o = STATIONS[n.st]?.skill;
    o && !PACE_CB.has(o) && (e[o] ||= []).push(n);
  }
  const n = [];
  for (let o = 0; o <= 14; o++) {
    if (o > 10) {
      n[o] = n[10];
      continue;
    }
    const s = Object.values(e).map((t) => t.filter((t) => t._s <= o).map((t) => [ladderTD(t, o), xpTierRate(Math.min(14, t._s0), t._L)]));
    n[o] = [0];
    for (let e = 1; e < t; e++)
      n[o][e] =
        xpcMed(
          s.map((t) => {
            let n = 0;
            for (const [o, s] of t) o <= e && s > n && (n = s);
            return n;
          }),
        ) || xpTierRate(0, 1);
  }
  let o = 0;
  for (let e = 1; e < t; e++) o += Tm(e);
  const s = (60 * XPC.H[0]) / o,
    r = tdPart("prod"),
    perMin = (e) => (n[0][Math.max(1, Math.min(e, t - 1))] * XPC.p0(ell(Math.min(e, t - 1))) * r) / XPTR.P,
    gap = (e) => (e < t ? perMin(e) * s * Tm(e) : perMin(t - 1) * s * Tm(t - 1) * Math.pow(XPC.grow, e - t + 1));
  ((XP_TABLE[0] = 0), (XP_TABLE[1] = 0));
  for (let t = 1; t < XP_RS.length - 1; t++) XP_TABLE[t + 1] = XP_TABLE[t] + Math.max(1, Math.round(gap(t)));
  ((XPC_N = [1]), (XPC_F = [[1]]));
  for (let e = 1; e <= 14; e++) {
    const s = starMult(e),
      r = (60 * xpcHours(e)) / o;
    let c = 0;
    const rate = (t) => ((n[e][t] * xpcPow(e, ell(t))) / XPTR.P) * s;
    for (let e = 1; e < t; e++) c += (XP_TABLE[e + 1] - XP_TABLE[e]) / rate(e);
    ((XPC_N[e] = Math.max(1, (60 * xpcHours(e)) / c)), (XPC_F[e] = [1]));
    for (let n = 1; n < t; n++) XPC_F[e][n] = ((XP_TABLE[n + 1] - XP_TABLE[n]) * XPC_N[e]) / rate(n) / (r * Tm(n)) / 1.9;
  }
  ((XPC_BEST = n), (XPC_TOPN = t), (XPC_ELL = ell), (XPC.perMin0 = perMin));
}
function xpcBuildFor() {
  tcount() && TDL ? xpcBuildTD() : (xpcBuild(), (XPC_TOPN = XPC_TOP), (XPC_ELL = (t) => t));
}
function tdApply() {
  (tdLayout(), applyCaps(), xpcBuildFor());
  try {
    (S && (S.xpcT = tcount()), refreshLevels(), paceApply(), applyStars(), recalc());
  } catch (t) {
    console.warn("tdApply", t);
  }
}
function tdBoot(t) {
  if (!tcount()) return void (S && (S.xpcT = 0));
  let e = null;
  try {
    e = t ? JSON.parse(t) : null;
  } catch (t) {}
  const n = XP_TABLE.slice();
  if ((xpcBuildFor(), (e?.xpcT ?? 0) !== tcount()))
    for (const t in S.xp) CXP_T[t] || (S.xp[t] = Math.round(xpcConvert(S.xp[t], n, XP_TABLE)));
  S.xpcT = tcount();
  try {
    (refreshLevels(), paceApply(), applyStars(), recalc());
  } catch (t) {}
  console.log(
    "v10.74 Transcendence",
    tcount(),
    "cap",
    XPC_TOPN,
    "· L99 needs",
    XP_TABLE[99],
    "· cap needs",
    XP_TABLE[XPC_TOPN],
    "· star ×",
    XPC_N.slice(1, 6)
      .map((t) => t.toFixed(1))
      .join(" "),
  );
}
transcend2 = ((t) =>
  function () {
    const e = tcount(),
      n = t.apply(this, arguments);
    return (tcount() !== e && tdApply(), n);
  })(transcend2);
const TRIB_FIX_V = 5,
  TRIB_FIX_MIN = 15;
function tribSrcOk(t, e) {
  return (
    !(e > 3) &&
    Object.values(ACTIONS).some((n) => {
      if (!n || n.retired || n.star || n.crate || n._lock || (n.lvl ?? 0) >= 9999 || ["field", "pasture"].includes(n.st)) return !1;
      const o = STATIONS[n.st]?.skill;
      return (
        !(!o || PACE_CB.has(o) || n.lvl > (MAX_LVL[o] || 99)) &&
        !(!n.out?.[t] && !(n.spot || []).some((e) => e[0] === t)) &&
        Object.keys(n.inp || {}).every((t) => tribSrcOk(t, e + 1))
      );
    })
  );
}
function tribMakeFixed(t) {
  const e = rankOf(t),
    n = [],
    o = MAX_LVL[t] || 99,
    s = "function" == typeof unitEfforts ? unitEfforts() : {},
    r = (SKILL_STATIONS[t] || [])
      .flatMap((t) => (STATION_ACTIONS[t] || []).map((e) => [t, e]))
      .filter(([, t]) => t && !t.retired && !t.star && !t.crate && !t._lock && (t.lvl ?? 0) <= o && (t.lvl ?? 0) < 9999),
    c = new Set(r.flatMap(([, t]) => Object.keys(t.out || {}))),
    a = r.some(([, t]) => !t.inp || !Object.keys(t.inp).length);
  for (const [o, i] of r) {
    const r = Object.entries(i.out || {}).filter(([t]) => ITEMS[t] && !ITEMS[t].untradeable);
    if (!r.length && !i.spot) continue;
    const l = Object.keys(i.inp || {});
    if (l.some((t) => !ITEMS[t])) continue;
    if (a && l.some((t) => !c.has(t))) continue;
    if ("farming" !== t && l.some((t) => !tribSrcOk(t, 0))) continue;
    const u = e ? Math.max(1, M.rate?.[o] || 0) : Math.max(40, M.rate?.[o] || 0);
    if (i.spot) {
      const t = i.spot.reduce((t, e) => t + e[1], 0);
      for (const [e, o] of i.spot)
        ITEMS[e] && n.push({ id: e, perMin: (60 * u) / Math.max(1, s[e] ?? (3 * i.hp * t) / o), lvl: i.lvl ?? i._L, s: i._s || 0 });
    } else for (const [t, e] of r) n.push({ id: t, perMin: (60 * u) / Math.max(1, s[t] ?? i.hp / e), lvl: i.lvl ?? i._L, s: i._s || 0 });
  }
  const i = {};
  for (const t of n) (!i[t.id] || t.perMin > i[t.id].perMin) && (i[t.id] = t);
  const l = Object.values(i).sort((t, e) => e.s - t.s || e.lvl - t.lvl);
  if (!l.length) return null;
  const u = tribRng(`${t}|${e}|${tcount()}`),
    p = Math.max(1, Math.ceil(l.length / 3)),
    pickFrom = (t, e) => {
      const n = l.slice(t, Math.max(t + 1, e));
      return n.length ? n[Math.floor(u() * n.length)] : null;
    },
    f = [l[0], pickFrom(1, p + 1), pickFrom(p + 1, l.length)].filter(Boolean).filter((t, e, n) => n.findIndex((e) => e.id === t.id) === e),
    _ = [0.5, 0.3, 0.2].slice(0, f.length),
    h = _.reduce((t, e) => t + e, 0);
  return f.map((t, e) => [t.id, Math.max(10, Math.round((15 * t.perMin * _[e]) / h))]);
}
((tribMake =
  (tribMake,
  function (t) {
    const n = `5|${t}|${rankOf(t)}|${tcount()}`,
      o = (S.tribFix ||= {}),
      s = o[t];
    if (s?.key === n && s.items?.length && s.items.every(([t]) => ITEMS[t])) return s.items.map((t) => t.slice());
    const r = tribMakeFixed(t);
    return (r && (o[t] = { key: n, items: r.map((t) => t.slice()) }), r);
  })),
  (skCost = ((t) =>
    function (e) {
      const n = t.apply(this, arguments);
      try {
        !PACE_CB.has(e) &&
          n.items?.length &&
          (n.coins = Math.max(100, Math.round(0.15 * n.items.reduce((t, [e, n]) => t + (ITEMS[e]?.value || 0) * n, 0))));
      } catch (t) {}
      return n;
    })(skCost)));
const tdPart = (t) =>
  Math.pow(TPOW[t] || 1, tcount()) * Math.pow(PWT[t] || 1, Math.min(5, tcount())) * Math.pow(PWT2[t] || 1, Math.max(0, tcount() - 5));
recalc4 = ((t) =>
  function () {
    t.apply(this, arguments);
    try {
      if (S?.asc && tcount()) {
        const t = "function" == typeof freshBoost ? freshBoost() : 1;
        ((M.xp /= tdPart("xp") * t), (M.cxp /= tdPart("cxp") * t));
      }
    } catch (t) {}
  })(recalc4);
//# sourceURL=ext142zd.js
