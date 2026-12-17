"use strict";
const WPW = 0.16,
  WPT = 1,
  TOOL_STEP = 0.125,
  TOOL_RANK = { basic_rod: -1 };
function toolRank(id) {
  if (id in TOOL_RANK) return TOOL_RANK[id];
  const it = ITEMS[id],
    lad = it?.slot && (TOOL_LADDER[it.slot] || []).filter((t) => t && !t.cosmetic && "basic_rod" !== t.id);
  if (!lad || !lad.length) return (TOOL_RANK[id] = 0);
  const ms = [...new Set(lad.map((t) => t.mult))].sort((a, b) => a - b);
  return (TOOL_RANK[id] = Math.max(0, ms.indexOf(it.mult)));
}
const wpToolMult = (id) => (id && ITEMS[id] ? 1 + 0.125 * (toolRank(id) + 1) : 1);
toolMult = function (st) {
  const slot = STATIONS[st]?.tool;
  return slot ? wpToolMult(S.equip?.[slot]) : 1;
};
const wpShed = (sk) => {
    try {
      if (!AC_SLOT?.[sk] || null == acShed(sk)) return 1;
      const a = acShedTool(sk)?.id,
        k = S.shedKeep?.[sk];
      return Math.max(wpToolMult(a), k && ITEMS[k] ? wpToolMult(k) : 1);
    } catch (e) {
      return 1;
    }
  },
  wpShare = (st) => ("undefined" != typeof CREW_SEC && (CREW_SEC[st] || (void 0 !== CREW_PRI[st] && CREW_PRI[st] !== st)) ? 0.5 : 1),
  wpCrew = (st) => ("function" == typeof crewPri ? S.workers?.[crewPri(st)] : S.workers?.[st]) || 0;
function wpRate(st) {
  const sk = STATIONS[st]?.skill;
  if (!sk) return 0;
  if (S.paused?.[st]) return 0;
  const n = wpCrew(st);
  if (!n) return 0;
  const h = "undefined" != typeof HX_ST ? HX_ST[st] : null,
    shop = Math.pow(1.04, (h && S.shops?.[h]) || 0),
    ws = upgMult("stations", (e) => e.sts?.includes(st)),
    eff = "function" == typeof workerEff ? workerEff() : 1;
  return WPW * n * wpShare(st) * wpShed(sk) * shop * ws * eff;
}
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (!M?.rate || !S?.workers) return r;
      M.capped = {};
      for (const st of STATION_ORDER) ((M.rate[st] = wpRate(st)), (M.tap[st] = 1 * (STATIONS[st]?.tool ? toolMult(st) : 1)));
      "harbour" in M.rate && ((M.rate.harbour = 0), (M.tap.harbour = 0));
    } catch (e) {
      console.warn("workpower", e);
    }
    return r;
  })(recalc);
try {
  recalc();
} catch (e) {}
const SUPPLY_K = {};
function supplyFix() {
  const ok = (a) =>
      a && !a.retired && !profIsVar(a) && !a.star && !a.crate && a.hp > 0 && a.lvl < 9999 && !((a._s0 ?? a._s ?? 0) > 0) && !a.hx && !a.acK,
    share = (st) => wpShare(st) || 1,
    src = {};
  for (const a of Object.values(ACTIONS)) {
    if (!ok(a)) continue;
    const put = (i, per) => {
      (!src[i] || per < src[i].per) && (src[i] = { a: a, per: per });
    };
    for (const [o, q] of Object.entries(a.out || {})) q > 0 && put(o, a.hp / q);
    if (Array.isArray(a.spot)) {
      const tot = a.spot.reduce((t, x) => t + (x[1] || 0), 0);
      for (const x of a.spot) x[1] > 0 && put(x[0], (a.hp * tot) / x[1]);
    }
  }
  const need = (a, mult, acc, d) => {
      if (!(d > 6))
        for (const [i, q] of Object.entries(a.inp || {})) {
          const s = src[i];
          if (!s) continue;
          const sk = STATIONS[s.a.st]?.skill;
          sk &&
            ((acc[sk] = (acc[sk] || 0) + (s.per * q * mult) / share(s.a.st)),
            s.a.inp && need(s.a, (mult * q * s.per) / s.a.hp, acc, d + 1));
        }
    },
    todo = [];
  for (const a of Object.values(ACTIONS)) {
    if (!ok(a) || !a.inp || a._supK) continue;
    const own = STATIONS[a.st]?.skill,
      acc = {};
    need(a, share(a.st) / a.hp, acc, 0);
    let k = 1;
    for (const sk in acc) sk !== own && (k = Math.max(k, acc[sk]));
    k > 1.05 && todo.push([a, k]);
  }
  for (const [a, k] of todo) {
    SUPPLY_K[a.id] = +k.toFixed(2);
    const own = STATIONS[a.st]?.skill,
      was = { ...a.inp };
    for (const [i, q] of Object.entries(a.inp)) {
      const s = src[i];
      s && STATIONS[s.a.st]?.skill !== own && (a.inp[i] = Math.max(1, Math.round(q / k)));
    }
    ((a._supK = k), (a._supWas = was));
    let got = k;
    for (const [i, q] of Object.entries(was)) {
      const s0 = src[i];
      s0 && STATIONS[s0.a.st]?.skill !== own && (got = Math.min(got, q / a.inp[i]));
    }
    const left = k / Math.max(1, got);
    left > 1.05 &&
      ((a._supSlow = +left.toFixed(2)),
      (a.hp = Math.max(1, Math.round(a.hp * left))),
      a._xpr > 0 && 0 === (a._s0 ?? a._s ?? 0) && a.lvl < 9999
        ? ((a._finHp = a.hp),
          (a._finXp = Math.round(a._xpr * a.hp * XPF(a.lvl) * (PACE_SK[STATIONS[a.st]?.skill] || 1) * PACE_ALL * 10) / 10),
          (a.xp = a._finXp))
        : (a.xp = Math.round(a.xp * left * 10) / 10));
  }
}
const XPF = (L) => Math.min(1, 0.45 + (0.55 * Math.max(0, (L || 1) - 1)) / 59),
  PACE_SK = { brewing: 1.2 },
  PACE_ALL = 1.3125;
function paceApply() {
  for (const st in STATION_ACTIONS)
    for (const a of STATION_ACTIONS[st] || []) {
      if (!(a && a.hp > 0 && a.lvl < 9999 && 0 === (a._s0 ?? a._s ?? 0))) continue;
      const k = 1;
      let ch = !1;
      (a.xp > 0 && a.xp !== a._finXp && ((a._xpr = a.xp / a.hp), (ch = !0)),
        a.hp !== a._finHp && ((a._finHp = Math.max(1, Math.round(a.hp * k))), (a.hp = a._finHp), (ch = !0)),
        ch &&
          a._xpr > 0 &&
          ((a._finXp = Math.round(a._xpr * a.hp * XPF(a.lvl) * (PACE_SK[STATIONS[st]?.skill] || 1) * PACE_ALL * 10) / 10),
          (a.xp = a._finXp)));
    }
}
let SUP_READY = !1;
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      paceApply();
    } catch (e) {
      console.warn("pace", e);
    }
    return r;
  })(recalc);
try {
  recalc();
} catch (e) {}
setTimeout(() => {
  try {
    SUP_READY || (supplyFix(), (SUP_READY = !0));
  } catch (e) {
    console.warn("supply", e);
  }
}, 0);
const HX_MAT = { build: 3, shops: 10, beds: 10, kitchens: 10 },
  hxScale = (inp, k) => {
    const o = {};
    for (const [i, q] of Object.entries(inp || {})) o[i] = /_plank$|^plank$|_slab$/.test(i) ? Math.ceil(q * k) : q;
    return o;
  };
((hxNeeds = ((o) =>
  function (L) {
    const n = o.apply(this, arguments);
    try {
      n?.inp && (n.inp = hxScale(n.inp, HX_MAT.build));
    } catch (e) {}
    return n;
  })(hxNeeds)),
  (acNeeds = ((o) =>
    function (a) {
      const n = o.apply(this, arguments);
      try {
        const k = HX_MAT[a?.acK];
        k && n?.inp && (n.inp = hxScale(n.inp, k));
      } catch (e) {}
      return n;
    })(acNeeds)));
try {
  (hxSync?.(), recalc());
} catch (e) {}
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      let ch = !1;
      for (const a of STATION_ACTIONS.workbench || []) {
        if (!a) continue;
        const sig = JSON.stringify(a.inp || {});
        a._pbSig !== sig && ((a._pbSig = sig), null != a._pbHp && ((a._pbHp = null), (ch = !0)));
      }
      ch && "function" == typeof pbFix && (pbFix(), paceApply());
    } catch (e) {}
    return r;
  })(recalc);
try {
  recalc();
} catch (e) {}
const pbRedo = () => {
  try {
    for (const a of STATION_ACTIONS.workbench || []) a && ((a._pbHp = null), (a._pbSig = JSON.stringify(a.inp || {})));
    (pbFix(), paceApply());
  } catch (e) {}
};
(setTimeout(pbRedo, 0), setTimeout(pbRedo, 1500));
//# sourceURL=workpower.js
