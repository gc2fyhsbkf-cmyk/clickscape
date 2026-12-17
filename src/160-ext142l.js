"use strict";
const XPC = {
    H: [7, 7, 6.5, 6, 5.5, 5, 4.5, 4, 3.5, 3, 2.5, 2],
    Hmin: 2,
    grow: 1.03,
    p0T: [
      [1, 0.053],
      [10, 0.09],
      [20, 0.18],
      [30, 0.59],
      [40, 1.3],
      [50, 2.4],
      [60, 5.2],
      [70, 8.8],
      [80, 17.7],
      [90, 27],
      [99, 80],
    ],
    p0(t) {
      const e = this.p0T;
      if (t <= e[0][0]) return e[0][1];
      for (let n = 1; n < e.length; n++)
        if (t <= e[n][0]) {
          const [P, r] = e[n - 1],
            [o, X] = e[n],
            a = (t - P) / (o - P);
          return r * Math.pow(X / r, a);
        }
      return e[e.length - 1][1];
    },
    spread: 2,
    pStar: [0, 865, 4300, 11800, 3e4, 8e4, 153e3, 364e3, 6e5, 78e4, 95e4, 11e5, 125e4, 14e5, 16e5].map((t, e) => (e ? 0.65 * t : t)),
  },
  XPC_BEST0 = [
    3e3, 3e3, 3e3, 3e3, 3e3, 3e3, 3122, 3250, 3250, 3250, 3250, 3250, 3250, 3250, 3970, 3970, 3970, 3970, 3970, 3970, 3970, 3970, 3970,
    3970, 3970, 3970, 3970, 3970, 3970, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359, 5359,
    5359, 5359, 5359, 5359, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996, 7996,
    7996, 7996, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930, 11930,
    11930, 11930, 11930, 17801, 17801, 17801, 17801, 17801, 17801, 17801, 17801, 17801, 17801,
  ],
  XP_RS = XP_TABLE.slice(),
  XPC_TOP = 99;
let XPC_BEST = null,
  XPC_N = [1],
  XPC_F = [[1]],
  XPC_ON = !1,
  XPC_TOPN = 99,
  XPC_ELL = (t) => t;
const xpcPow = (t, e) => XPC.pStar[Math.min(t, XPC.pStar.length - 1)] * Math.pow(XPC.spread, (e - 50) / 98),
  xpcHours = (t) => (t < XPC.H.length ? XPC.H[t] : XPC.Hmin),
  xpcMed = (t) => {
    const e = t.filter((t) => t > 0).sort((t, e) => t - e);
    return e.length ? e[e.length >> 1] : 0;
  };
function xpcBestTable() {
  const t = {};
  for (const e of Object.values(ACTIONS)) {
    if (!e || e.retired || e.star || e.crate || "number" != typeof e._L || null == e._s || !(e.hp > 0) || !(e.xp > 0)) continue;
    const n = STATIONS[e.st]?.skill;
    n && !PACE_CB.has(n) && (t[n] ||= []).push([e._s, e._L, xpTierRate(Math.min(14, e._s), e._L), e]);
  }
  const e = [];
  for (let n = 0; n <= 14; n++) {
    e[n] = [0];
    const P = Object.values(t).map((t) =>
      t.filter((t) => t[0] <= n).map(([t, e, P, r]) => ["function" == typeof ladderL ? ladderL(r, n) : e, P]),
    );
    for (let t = 1; t <= 99; t++)
      e[n][t] =
        xpcMed(
          P.map((e) => {
            let n = 0;
            for (const [P, r] of e) P <= t && r > n && (n = r);
            return n;
          }),
        ) || xpTierRate(0, 1);
  }
  return e;
}
function xpcBuild() {
  XPC_BEST = xpcBestTable();
  const T = (t) => Math.pow(XPC.grow, Math.min(t, 99));
  let t = 0;
  for (let e = 1; e < 99; e++) t += T(e);
  const e = (60 * XPC.H[0]) / t,
    perMin0 = (t) => (((t) => XPC_BEST0[Math.min(t, 98) - 1] || XPC_BEST[0][Math.min(t, 98)])(t) * XPC.p0(Math.min(t, 99))) / XPTR.P,
    gap = (t) => (t < 99 ? perMin0(t) * e * T(t) : (perMin0(98) * e * T(99) * xpTierRate(0, t)) / xpTierRate(0, 98));
  ((XP_TABLE[0] = 0), (XP_TABLE[1] = 0));
  for (let t = 1; t < XP_RS.length - 1; t++) XP_TABLE[t + 1] = XP_TABLE[t] + Math.max(1, Math.round(gap(t)));
  XPC_N = [1];
  for (let e = 1; e <= 14; e++) {
    const n = starMult(e);
    let P = 0;
    for (let t = 1; t < 99; t++) P += (XP_TABLE[t + 1] - XP_TABLE[t]) / (((XPC_BEST[e][t] * xpcPow(e, t)) / XPTR.P) * n);
    XPC_N[e] = Math.max(1, (60 * xpcHours(e)) / P);
    const r = (60 * xpcHours(e)) / t;
    XPC_F[e] = [1];
    for (let t = 1; t < 99; t++) {
      const P = ((XP_TABLE[t + 1] - XP_TABLE[t]) * XPC_N[e]) / (((XPC_BEST[e][t] * xpcPow(e, t)) / XPTR.P) * n);
      XPC_F[e][t] = P / (r * T(t));
    }
  }
  ((XPC.perMin0 = perMin0), (XPC_ON = !0));
}
function xpcConvert(t, e, n) {
  t = t || 0;
  let P = 1;
  for (; P < e.length - 2 && t >= e[P + 1];) P++;
  const r = Math.max(0, Math.min(1, (t - e[P]) / Math.max(1, e[P + 1] - e[P])));
  return n[P] + r * (n[P + 1] - n[P]);
}
function xpcMigrate(t) {
  let e = null;
  try {
    e = t ? JSON.parse(t) : null;
  } catch (t) {}
  if (e?.xpc >= 1) return ((S.xpc = e.xpc), !1);
  for (const t in S.xp) CXP_T[t] || (S.xp[t] = Math.round(xpcConvert(S.xp[t], XP_RS, XP_TABLE)));
  try {
    for (const t of S.goals || []) "skill" === t?.t && null != t.x0 && (t.x0 = Math.round(xpcConvert(t.x0, XP_RS, XP_TABLE)));
  } catch (t) {}
  return ((S.xpc = 1), !0);
}
function xpCurveInit(t) {
  xpcBuild();
  const e = xpcMigrate(t);
  try {
    (applyCaps(), refreshLevels(), paceApply(), recalc());
  } catch (t) {}
  console.log(
    "v10.55 XP curve:",
    "L99 needs",
    XP_TABLE[99],
    "(RS",
    XP_RS[99] + ")",
    e ? "· save moved" : "",
    "· star ×",
    XPC_N.slice(1, 8)
      .map((t) => t.toFixed(1))
      .join(" "),
  );
}
((paceApply = function () {
  PACE_KEY = tcount() + "|" + totalRanks();
  for (const t of SKILL_ORDER)
    PACE_CB.has(t) || (KT[t] = Array.from({ length: 60 }, (t, e) => (e ? 1 / (XPC_N[Math.min(e, XPC_N.length - 1)] || 1) : 1)));
}),
  (gainXP = ((t) =>
    function (e, n) {
      try {
        if (XPC_ON && !PACE_CB.has(e) && S?.xp && e in S.xp) {
          const t = rankOf(e);
          if (t) {
            const P = XPC_F[Math.min(t, XPC_F.length - 1)],
              r = Math.min(XPC_TOPN - 1, LV[e] || 1);
            P && P[r] > 0 && (n *= P[r]);
          }
        }
      } catch (t) {}
      return t.call(this, e, n);
    })(gainXP)),
  (gainXP = ((t) =>
    function (e, n) {
      try {
        if (XPC_ON && !CBX_HIT && PACE_CB.has(e) && S?.xp && e in S.xp) {
          const t = LV[e] || 1,
            P = XP_TABLE[t + 1] - XP_TABLE[t],
            r = XP_RS[t + 1] - XP_RS[t];
          P > 0 && r > 0 && (n *= P / r);
        }
      } catch (t) {}
      return t.call(this, e, n);
    })(gainXP)),
  (masteryLvl = ((t) =>
    function (e) {
      if (!XPC_ON || !S?.xp || !LV[e] || LV[e] < MAX_LVL[e]) return t.apply(this, arguments);
      const n = MAX_LVL[e],
        P = (XP_RS[n + 1] - XP_RS[n]) / Math.max(1, XP_TABLE[n + 1] - XP_TABLE[n]),
        r = (S.xp[e] - XP_TABLE[n]) * P;
      return r > 0 ? Math.min(50, Math.floor(Math.sqrt(r / 25e4))) : 0;
    })(masteryLvl)),
  (newState = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      return (XPC_ON && (e.xpc = 1), e);
    })(newState)));
//# sourceURL=ext142l.js
