"use strict";
// v14.68 · HARD-CODED XP (BIBLE §1 "XP and progression")
// - Every recipe's XP and work are fixed literal numbers (409-xpdata.js). The XP shown is exactly the XP gained.
// - Nothing can change a recipe's XP while the game runs: it is locked to the literal number.
// - Stars: XP needed per level at star k = the level table × a fixed per-skill star scale (409-xpdata.js).
// - Proficiency (Daniel's rule): XP per action = curve(resource level + proficiency) × work, i.e. the action's XP
//   × curve(L + P) / curve(L), using the bible's fixed curve.
// - Saves are converted once so nobody gains or loses a level.

// the bible's XP curve (XP per unit of work by level), extended past 90 at its last slope
const XPF_ANCH = [
    [1, 3.1875],
    [15, 5.44],
    [30, 9.1167],
    [46, 15.15],
    [60, 23.0562],
    [75, 31.7611],
    [90, 42.875],
  ],
  XPF_SLOPE = 0.740927; // (42.875 - 31.7611) / 15
function xfCurve(L) {
  if (L >= 90) return 42.875 + (L - 90) * XPF_SLOPE;
  if (L <= 1) return 3.1875;
  for (let i = 1; i < XPF_ANCH.length; i++) {
    const [l1, c1] = XPF_ANCH[i];
    if (L <= l1) {
      const [l0, c0] = XPF_ANCH[i - 1];
      return c0 + ((L - l0) / (l1 - l0)) * (c1 - c0);
    }
  }
  return 42.875;
}
const xfLevel = (a) => {
  const L = a?._L ?? a?.lvl ?? 1;
  return L >= 9999 ? a?._L || 1 : L;
};
// XP multiplier of proficiency for an action (1 at 0 proficiency)
function profXpMul(a, P) {
  if (!a) return 1;
  P ??= typeof profLvl === "function" ? profLvl(a) : 0;
  if (!(P > 0)) return 1;
  const L = xfLevel(a);
  return xfCurve(L + P) / xfCurve(L);
}

// ---------- level tables ----------
for (let i = 0; i < XPD_TABLE.length; i++) XP_TABLE[i] = XPD_TABLE[i];
XP_TABLE.length = XPD_TABLE.length;
const XF_TAB = {}; // skill -> rank -> table
function xfTableFor(sk, rk) {
  const key = sk + "|" + rk;
  if (XF_TAB[key]) return XF_TAB[key];
  let T;
  if (XPD_CB_TABLES[sk]) T = XPD_CB_TABLES[sk].slice();
  else if ("bosshunter" === sk) {
    const f = XPD_BH[Math.min(rk, XPD_BH.length - 1)];
    T = [0, 0];
    for (let L = 1; L < XPD_TABLE.length - 1; L++) T[L + 1] = T[L] + Math.round((XPD_TABLE[L + 1] - XPD_TABLE[L]) * (f[Math.min(L - 1, f.length - 1)] || f[f.length - 1]));
  } else {
    const F = XPD_STAR[sk],
      k = F ? F[Math.min(rk, F.length - 1)] : 1;
    T = XPD_TABLE.map((x) => Math.round(x * k));
  }
  return (XF_TAB[key] = T);
}
let XF_SIG = "";
function xfTables(force) {
  if (!S?.xp) return;
  const sig = SKILL_ORDER.map((s) => rankOf(s)).join(",");
  if (!force && sig === XF_SIG) return;
  XF_SIG = sig;
  for (const sk of SKILL_ORDER) CXP_T[sk] = xfTableFor(sk, rankOf(sk));
  XPD_CB_TABLES.strength && (CXP_T.strength = XPD_CB_TABLES.strength.slice());
}
// save conversion: keep each skill's level and progress into it
function xfConvert(oldT, newT, x) {
  const top = Math.min(oldT.length, newT.length) - 1;
  let L = 1;
  for (; L < top && x >= oldT[L + 1]; ) L++;
  if (L >= top) return newT[top] + (x - oldT[top]) * ((newT[top] - newT[top - 1]) / Math.max(1, oldT[top] - oldT[top - 1]));
  const f = (x - oldT[L]) / Math.max(1, oldT[L + 1] - oldT[L]);
  return newT[L] + f * (newT[L + 1] - newT[L]);
}
function xfMigrate() {
  if (!S?.xp) return xfTables(!0);
  if (S.xpfix68) {
    // v14.73: the level tables became x0.8; keep every skill's level and progress
    let k = 1;
    S.xpfix73 || ((k *= 0.8), (S.xpfix73 = 1));
    S.xpfix75 || ((k *= 0.363979), (S.xpfix75 = 1)); // v14.75: same factor as the tables
    if (1 !== k) {
      for (const sk of SKILL_ORDER) S.xp[sk] > 0 && (S.xp[sk] = Math.round(k * S.xp[sk]));
      xfTables(!0);
      return refreshLevels();
    }
    return xfTables(!0);
  }
  const old = {};
  for (const sk of SKILL_ORDER) old[sk] = xpT(sk).slice();
  xfTables(!0);
  for (const sk of SKILL_ORDER) {
    const x = S.xp[sk] || 0;
    x > 0 && (S.xp[sk] = Math.round(xfConvert(old[sk], xpT(sk), x)));
  }
  S.xpfix68 = S.xpfix73 = S.xpfix75 = 1;
  refreshLevels();
}

// ---------- fixed recipe XP ----------
function xfActions() {
  for (const id in XPD_ACT) {
    const a = ACTIONS[id];
    if (!a) continue;
    const [x] = XPD_ACT[id];
    try {
      if (Object.getOwnPropertyDescriptor(a, "xp")?.get?._xf) continue;
      const g = () => x;
      ((g._xf = 1), (g._xpr = 1)); // _xpr: the XP-rule and star passes leave a locked XP alone
      Object.defineProperty(a, "xp", { get: g, set() {}, configurable: !0, enumerable: !0 });
      a.thieve && (a.thieve = { ...a.thieve, xp: x });
      a.rooftop_course && (a.rooftop_course = { ...a.rooftop_course, xp: x });
    } catch (e) {}
  }
}
// The data passes (levels, work, ingredient sizes, values) still run as before; only XP is locked. Every write to
// a recipe's XP now does nothing, so no pass can move it.
try {
  xfActions();
} catch (e) {
  console.warn("xf actions", e);
}
// tier-2 level getters and others may re-run later: re-pin XP after them
for (const ms of [800, 2600, 9500])
  setTimeout(() => {
    try {
      xfActions();
    } catch (e) {}
  }, ms);
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      xfMigrate();
    } catch (e) {
      console.warn("xf migrate", e);
    }
    return r;
  })(load);
recalc = ((o) =>
  function () {
    try {
      xfTables();
    } catch (e) {}
    return o.apply(this, arguments);
  })(recalc);
setTimeout(() => {
  try {
    xfMigrate();
  } catch (e) {}
}, 0);
//# sourceURL=xpfixed.js
