"use strict";
const PROF = { max: 50, mins50: 1440, realK: 0.012, pow: 2.5, refCap: 100, base: 418, perStar: 1.5, target: 30 },
  PROF_GATHER = ["mine", "forest", "fish", "hunt", "thieve", "field", "pasture"],
  PROF_SIG = { mine: "furnace", forest: "sawmill", fish: "range" },
  profPref = (s, L) => PROF.base * Math.pow(PROF.perStar, s - 2) * (0.15 + (0.85 * Math.min(L || 1, 99)) / 99),
  profS0 = (a) => a._s0 ?? a._s ?? 0,
  profIsVar = (a) => !(!a || (!a.variantOf && !VAR_OF?.[a.id])),
  profRoot = (id) => {
    let a = ACTIONS[id];
    for (let i = 0; a && i < 4 && profIsVar(a); i++) a = ACTIONS[a.variantOf || VAR_OF[a.id]];
    return a;
  };
let PROF_RAW_T = null;
try {
  PROF_RAW_T = JSON.parse(localStorage.getItem(SAVE_KEY) || "null")?.target || null;
} catch (e) {}
function profRootOfId(id) {
  if (!id) return null;
  if (ACTIONS[id]) return profRoot(id);
  const m = id.match(/^pad_(.+)_\d+_\d+$/) || id.match(/^(.+)_(?:v|b)\d+$/);
  return m && ACTIONS[m[1]] ? profRoot(m[1]) : null;
}
function profFixTargets() {
  if (!S?.target) return;
  const raw = PROF_RAW_T || {};
  for (const st of Object.keys(S.target)) {
    const cur = ACTIONS[S.target[st]];
    if (cur && !cur.retired && !profIsVar(cur) && (!raw[st] || raw[st] === cur.id)) continue;
    const r = profRootOfId(raw[st] && raw[st] !== cur?.id && !ACTIONS[raw[st]]?.retired ? raw[st] : S.target[st]);
    r &&
      !r.retired &&
      r.st === st &&
      !r._lock &&
      (r.lvl || 1) <= (LV[STATIONS[st].skill] || 1) &&
      ((S.target[st] = r.id), S.prog && (S.prog[st] = 0));
  }
  PROF_RAW_T = null;
}
load = ((o) =>
  function () {
    try {
      PROF_RAW_T = JSON.parse(localStorage.getItem(SAVE_KEY) || "null")?.target || null;
    } catch (e) {}
    return o.apply(this, arguments);
  })(load);
let PROF_K_DONE = !1;
const PROF_K = {};
function profBuildK() {
  const kItem = {},
    setMin = (it, k) => {
      kItem[it] = Math.min(kItem[it] ?? 1 / 0, k);
    },
    live = Object.values(ACTIONS).filter((a) => a && !a.retired && !profIsVar(a) && !a.star && !a.crate && a.hp > 0 && STATIONS[a.st]);
  for (const a of live) {
    if (!PROF_GATHER.includes(a.st)) continue;
    const s = profS0(a),
      k = s >= 1 ? Math.max(1, Math.round(profPref(s, a._L ?? a.lvl) / (a.hp * (PROF.target / 60)))) : 1;
    PROF_K[a.id] = k;
    for (const it of Object.keys(a.out || {})) setMin(it, k);
    for (const [it] of a.spot || []) setMin(it, k);
    for (const [it] of a.thieve?.loot || []) setMin(it, k);
  }
  const recipes = live.filter((a) => !PROF_GATHER.includes(a.st) && a.inp && Object.keys(a.inp).length);
  for (let pass = 0; pass < 6; pass++) {
    const next = {};
    for (const a of recipes) {
      const k = Math.max(1, ...Object.keys(a.inp).map((it) => (Number.isFinite(kItem[it]) ? kItem[it] : 1)));
      PROF_K[a.id] = k;
      for (const it of Object.keys(a.out || {})) (it in kItem && !pass) || (next[it] = Math.min(next[it] ?? 1 / 0, k));
    }
    for (const it in next)
      PROF_GATHER.some((st) =>
        (STATION_ACTIONS[st] || []).some(
          (g) => g && !g.retired && !profIsVar(g) && (g.out?.[it] || (g.spot || []).some((x) => x[0] === it)),
        ),
      ) || (kItem[it] = next[it]);
  }
  for (const id in PROF_K) {
    const a = ACTIONS[id],
      k = PROF_K[id];
    k <= 1
      ? delete PROF_K[id]
      : ((a._hpB = a.hp),
        (a._xpB = a.xp),
        (a._k = k),
        (a.hp = Math.round(a.hp * k * 10) / 10),
        (a.xp = a.xp * k),
        a.thieve && (a.thieve = { ...a.thieve, xp: a.xp }));
  }
  PROF_K_DONE = !0;
}
function profFixXP() {
  for (const id in PROF_K) {
    const a = ACTIONS[id];
    let covered = !1;
    try {
      covered = spOn() && null != spPos(a, rankOf(spSkill(a)));
    } catch (e) {}
    if (covered) continue;
    let line = 0;
    try {
      const sk = spSkill(a);
      spOn() && sk && !PACE_CB.has(sk) && a.lvl < 9999 && (line = spLine(rankOf(sk), a.lvl) * a.hp);
    } catch (e) {}
    a.xp = line > 0 ? line : a._xpB * a._k;
  }
}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (S?.xp) {
        if (!PROF_K_DONE) {
          profBuildK();
          try {
            spApply();
          } catch (e) {}
          try {
            econRevalue();
          } catch (e) {}
        }
        (profFixXP(), profFixTargets(), profStarterTools(), profHolyXP());
        for (const a of Object.values(ACTIONS)) a && !a.retired && !profIsVar(a) && a.hp > 0 && a.xp !== a._xpSet && (a._xpS = a.xp);
        profBoostXP();
      }
    } catch (e) {
      console.warn("prof k", e);
    }
    return r;
  })(applyStars);
const PROF_PACE0 = 1,
  profPace0 = (a) => {
    let rk = 0;
    try {
      rk = rankOf(STATIONS[a.st]?.skill);
    } catch (e) {}
    return rk ? 1 : PROF_PACE0;
  },
  profVarOpen = (v) => {
    if (!v || v.retired || v._lock || !(v.hp > 0) || !(v.xp > 0)) return !1;
    const sk = STATIONS[v.st]?.skill;
    let rk = 0;
    try {
      rk = rankOf(sk);
    } catch (e) {}
    return (v._s ?? 0) <= rk && (v.lvl ?? 9999) <= (LV[sk] || 1);
  };
function profSnapLine() {
  for (const a of Object.values(ACTIONS)) {
    if (
      !a ||
      a.retired ||
      profIsVar(a) ||
      a.star ||
      a.crate ||
      a.hx ||
      !(a._xpS > 0) ||
      !(a.hp > 0) ||
      !STATIONS[a.st] ||
      /^p_holy_/.test(a.id)
    )
      continue;
    if (0 !== (a._s0 ?? a._s ?? 0) || !(a.lvl < 100) || COMBAT_SKILLS.includes(STATIONS[a.st].skill)) continue;
    const want = spLine(0, a.lvl) * a.hp,
      r = a._xpS / want;
    (r > 1.05 || r < 0.95) && ((a._xpS = want), (a.xp = a._xpSet = want));
  }
}
function profBoostXP(sk) {
  try {
    sk || profSnapLine();
  } catch (e) {}
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || profIsVar(a) || a.star || a.crate || !(a._xpS > 0) || !STATIONS[a.st]) continue;
    if (sk && STATIONS[a.st].skill !== sk) continue;
    let r = a._xpS / a.hp;
    ((a.xp = a._xpSet = r * a.hp * profPace0(a)),
      a.thieve && (a.thieve = { ...a.thieve, xp: a.xp }),
      a.rooftop_course && (a.rooftop_course = { ...a.rooftop_course, xp: a.xp }));
  }
  for (const st of PROF_GATHER) {
    if ("thieve" === st || (sk && STATIONS[st]?.skill !== sk)) continue;
    const ssk = STATIONS[st]?.skill;
    let rk = 0;
    try {
      rk = rankOf(ssk);
    } catch (e) {}
    const L = (STATION_ACTIONS[st] || [])
      .filter(
        (a) =>
          a &&
          !a.retired &&
          !a._lock &&
          !profIsVar(a) &&
          !a.star &&
          !a.crate &&
          !a.hx &&
          !a.hxSide &&
          !a.quarry &&
          a.hp > 0 &&
          a.xp > 0 &&
          a.lvl <= (LV[ssk] || 1) &&
          (a._s0 ?? a._s ?? 0) <= rk,
      )
      .sort((x, y) => {
        const [a0, a1] = profOrder(x),
          [b0, b1] = profOrder(y);
        return a0 - b0 || a1 - b1;
      });
    for (let i = L.length - 2; i >= 0; i--) {
      const hi = L[i + 1].xp / L[i + 1].hp;
      L[i].xp / L[i].hp > hi / 1.04 && (L[i].xp = L[i]._xpSet = (hi / 1.04) * L[i].hp);
    }
  }
  if (!sk || "prayer" === sk) {
    const alt = (STATION_ACTIONS.altar || []).filter((b) => b && !b.retired && !profIsVar(b) && b.hp > 0 && b.xp > 0 && b.lvl < 9999);
    for (const h of alt) {
      if (!(/^p_holy_/.test(h.id) && h._xpS > 0)) continue;
      let best = 0;
      for (const b of alt) !/^p_holy_|silk/.test(b.id) && b.lvl <= h.lvl && (best = Math.max(best, b.xp / b.hp));
      h.xp = h._xpSet = Math.max((h._xpS / h.hp) * profPace0(h), 1.3 * best) * h.hp;
    }
  }
}
gainXP = ((o) =>
  function (sk) {
    const before = LV[sk],
      r = o.apply(this, arguments);
    try {
      LV[sk] !== before && profBoostXP(sk);
    } catch (e) {}
    return r;
  })(gainXP);
{
  const LAD = (f1, f4, f8) => [
      f1,
      ["workers", 1.2],
      ["xp", 1.1],
      f4,
      ["cap", 10],
      ["coins", 1.25],
      ["workers", 1.25],
      f8,
      ["xp", 1.15],
      ["speed", 1.5],
    ],
    GATHER = LAD(["double", 0.1], ["double", 0.1], ["double", 0.1]),
    CRAFT = LAD(["save", 0.1], ["double", 0.1], ["save", 0.1]);
  for (const sk of ["mining", "woodcutting", "fishing", "hunter", "farming", "thieving"]) STAR_LADDER[sk] = GATHER;
  for (const sk of ["smithing", "cooking", "crafting", "fletching", "brewing", "spellcraft", "construction", "darkmagic", "prayer"])
    STAR_LADDER[sk] = CRAFT;
  try {
    SP_CACHE = null;
  } catch (e) {}
}
function profStarterTools() {
  for (const slot in TOOL_LADDER || {}) {
    const t = TOOL_LADDER[slot]?.[0];
    if (t?._req) for (const k in t._req) "number" == typeof t._req[k] && (t._req[k] = 1);
  }
}
function profHolyXP() {
  let rk = 0;
  try {
    rk = rankOf("prayer");
  } catch (e) {}
  for (const a of STATION_ACTIONS.altar || [])
    if (a && /^p_holy_/.test(a.id) && !profIsVar(a) && a.hp > 0 && a.lvl < 9999)
      try {
        a.xp = Math.max(1, Math.round(spLine(rk, a.lvl) * a.hp * 1.3 * 10) / 10);
      } catch (e) {}
}
const profStore = () => (S.prof ||= {}),
  profReal = (s, L) => profPref(s, L) * PROF.realK,
  profRef = (a) => Math.max(1, Math.min(PROF.refCap, (profReal(profS0(a), a.lvl < 9999 ? a.lvl : (a._L ?? 1)) / a.hp) * 60)),
  profNeed = (a, n) => profRef(a) * PROF.mins50 * Math.pow(n / PROF.max, PROF.pow),
  profMax = (a) => {
    let rk = 0;
    try {
      rk = rankOf(STATIONS[a?.st]?.skill);
    } catch (e) {}
    return 100 + 20 * Math.min(18, rk || 0) + 10 * (S?.trans?.count || 0); // v14.98: +20 per AC (was +10)
  },
  PROF_GRP = {};
function profGroupKey(a) {
  if (!a) return null;
  if ("anvil" === a.st && a.metal) return "g:anvil:" + a.metal;
  if ("fletch" === a.st) {
    const o = Object.keys(a.out || {})[0] || "",
      line =
        "arrow_shaft" === o
          ? "shafts"
          : /_arrow$/.test(o)
            ? "arrows"
            : /(_stave|_rbow|bow)$/.test(o)
              ? "bows"
              : /(_shaft|_mstaff)$/.test(o)
                ? "staffs"
                : null;
    if (line) return "g:fletch:" + line;
  }
  return null;
}
const profKey = (a) => profGroupKey(a) || a.id,
  profCmp = (x, y) => {
    const [a0, a1] = profOrder(x),
      [b0, b1] = profOrder(y);
    return a0 - b0 || a1 - b1;
  };
function profRep(a) {
  const k = profGroupKey(a);
  if (!k) return a;
  if (PROF_GRP[k]) return PROF_GRP[k];
  let best = null;
  for (const b of STATION_ACTIONS[a.st] || [])
    !(!b || b.retired || profIsVar(b) || b.star || b.crate) &&
      b.hp > 0 &&
      profGroupKey(b) === k &&
      (!best || profCmp(b, best) < 0) &&
      (best = b);
  return (PROF_GRP[k] = best || a);
}
function profKeyAct(k) {
  if (ACTIONS[k]) return ACTIONS[k];
  const m = /^g:([^:]+):/.exec(k);
  if (!m) return null;
  const a = (STATION_ACTIONS[m[1]] || []).find((b) => b && profGroupKey(b) === k);
  return a ? profRep(a) : null;
}
function profGroupName(a) {
  const k = profGroupKey(a);
  if (!k) return "";
  const [, st, g] = k.split(":");
  return "anvil" === st
    ? (ITEMS[g + "_bar"]?.name.replace(/ bar$/i, "") || g) + " working"
    : { arrows: "Arrows", shafts: "Arrow shafts", bows: "Bows", staffs: "Staffs" }[g] || g;
}
function profLvl(a) {
  if (!a) return 0;
  const R = profRep(a),
    u = S.prof?.[profKey(a)] || 0;
  let lo = 0,
    hi = profMax(R);
  for (; lo < hi;) {
    const m = (lo + hi + 1) >> 1;
    u >= profNeed(R, m) ? (lo = m) : (hi = m - 1);
  }
  return lo;
}
function profProgress(a) {
  const R = profRep(a),
    L = profLvl(a);
  if (L >= profMax(R)) return [L, 1];
  const u = S.prof?.[profKey(a)] || 0,
    a0 = L ? profNeed(R, L) : 0,
    a1 = profNeed(R, L + 1);
  return [L, Math.max(0, Math.min(1, (u - a0) / (a1 - a0)))];
}
const profOrder = (a) => [profS0(a), a._L ?? a.lvl ?? 0],
  PROF_CARRYC = {};
function profCarry(a) {
  return 1;
}
function profCarryOld(a) {
  const k = profKey(a),
    me = profLvl(a),
    sk0 = STATIONS[a.st]?.skill,
    sig = me + "|" + (LV[sk0] || 1) + "|" + a.id,
    c = PROF_CARRYC[k],
    t = Date.now();
  if (c && c[2] === sig && t - c[1] < 3e3) return c[0];
  const R = profRep(a),
    seen = new Set([k]);
  let best = 0;
  for (const b of STATION_ACTIONS[a.st] || []) {
    if (!b || b.retired || profIsVar(b)) continue;
    const kb = profKey(b);
    !seen.has(kb) && S.prof?.[kb] && (seen.add(kb), profCmp(profRep(b), R) > 0 && (best = Math.max(best, profLvl(b))));
  }
  const carry = 1 + 0.1 * Math.max(0, best - me),
    sk = STATIONS[a.st]?.skill,
    lv = R.lvl < 9999 ? R.lvl : LV[sk],
    skill = 1 + 0.05 * Math.max(0, (LV[sk] || 1) - lv),
    v = Math.min(5, Math.max(carry, skill));
  return ((PROF_CARRYC[k] = [v, t, sig]), v);
}
const PROF_XP_PER = 0.04,
  profYld = (L) => (L >= 100 ? 0.3 : L >= 75 ? 0.25 : L >= 50 ? 0.2 : L >= 35 ? 0.15 : L >= 20 ? 0.1 : L >= 5 ? 0.05 : 0),
  profPerks = (L) => ({ speed: 0, xp: PROF_XP_PER * L, yld: profYld(L), by: L >= 15 ? 0.05 : 0, dxp: 0, sig: L >= 25 ? 0.02 : 0 }),
  PROF_MS = [
    [30, { rare: 1.5 }],
    [50, { rare: 2, title: "Master" }],
    [100, { rare: 3, title: "Grandmaster" }],
  ],
  profMs = (L) => {
    let o = { wk: 1, rare: 1, title: "" };
    for (const [l, v] of PROF_MS) L >= l && (o = { ...o, ...v });
    return o;
  },
  profHasRare = (st) => !!BONUS_DROPS?.[st],
  PROF_SIGR = {};
function profSigRecipe(st, item) {
  const key = st + ":" + item;
  if (key in PROF_SIGR) return PROF_SIGR[key];
  const sst = PROF_SIG[st],
    c = (STATION_ACTIONS[sst] || [])
      .filter((r) => r && !r.retired && !r.star && r.inp?.[item] && 1 === Object.keys(r.out || {}).length)
      .sort((x, y) => Object.keys(x.inp).length - Object.keys(y.inp).length || (x.lvl || 0) - (y.lvl || 0));
  return (PROF_SIGR[key] = c[0] || null);
}
let PROF_CAP = null;
function profHalve(old) {
  const out = {};
  for (const id in old || {}) {
    const a = profKeyAct(id);
    if (!a) continue;
    const L = Math.floor(profLvlU(a, old[id]) / 2);
    L > 0 && (out[id] = profNeed(a, L));
  }
  return out;
}
function profLvlU(a, u) {
  let lo = 0,
    hi = profMax(a);
  for (; lo < hi;) {
    const m = (lo + hi + 1) >> 1;
    u >= profNeed(a, m) ? (lo = m) : (hi = m - 1);
  }
  return lo;
}
((add = ((o) =>
  function (id, n) {
    return (PROF_CAP && n > 0 && (PROF_CAP[id] = (PROF_CAP[id] || 0) + n), o.apply(this, arguments));
  })(add)),
  (produce = ((o) =>
    function (t, e, a) {
      try {
        const x = ACTIONS[S.target?.[t]];
        if (x && e > 0) {
          const L = profLvl(x);
          ((e *= 1 + profPerks(L).speed), void 0 !== a && a < 1 && (e *= profMs(L).wk));
        }
      } catch (err) {}
      return o.call(this, t, e, a);
    })(produce)),
  (doYield = ((o) =>
    function (st, a, n, s = 1) {
      const prev = PROF_CAP;
      let r, cap;
      PROF_CAP = {};
      try {
        r = o.apply(this, arguments);
      } finally {
        ((cap = PROF_CAP), (PROF_CAP = prev));
      }
      try {
        const B = BONUS_DROPS?.[st];
        if (r > 0 && B && a && !a.star && !profIsVar(a)) {
          const k = profMs(profLvl(a)).rare - 1;
          if (k > 0) {
            const c = rollCount(r, B.chance * k * (M.luck || 1) * (("mine" === st && M.gemx) || 1));
            for (let i = 0; i < c; i++) {
              const it = pickWeighted(B.table);
              rareGet(it, 1, "skill");
              try {
                logItem(it, 1);
              } catch (e) {}
            }
          }
        }
      } catch (e) {}
      try {
        if (r > 0 && a && !a.star && !a.crate && !a.retired && !profIsVar(a) && STATIONS[st]) {
          const L = profLvl(a),
            P = profPerks(L),
            sk = STATIONS[st].skill,
            pk = profKey(a);
          profStore()[pk] = (S.prof[pk] || 0) + r * profCarry(a) * (pk === a.id ? 1 : profRef(profRep(a)) / profRef(a));
          const mains = [...Object.keys(a.out || {}), ...(a.spot || []).map((x) => x[0])].filter((it) => cap[it] > 0);
          for (const it of mains) {
            const c = cap[it],
              sure = Math.floor(P.yld),
              extra = c * sure + rollCount(c, P.yld - sure);
            if ((extra > 0 && add(it, extra), P.sig && !a.inp && PROF_SIG[st])) {
              const R = profSigRecipe(st, it),
                m = R ? rollCount(c, P.sig) : 0;
              if (m > 0) {
                const q = R.inp[it],
                  other = Object.keys(R.inp).filter((k) => k !== it);
                if (other.length && "mine" === st) for (const k of other) add(k, R.inp[k] * m);
                else {
                  const take = Math.min(m, Math.floor(have(it) / q));
                  if (take > 0) {
                    remove(it, take * q);
                    const [oid, oq] = Object.entries(R.out)[0];
                    (add(oid, oq * take), gainXP(STATIONS[R.st].skill, R.xp * take));
                  }
                }
              }
            }
          }
          if (P.by && "mine" === st && ITEMS.coal) {
            const c = rollCount(r, P.by);
            c && add("coal", c);
          }
          if (P.dxp) {
            const d = rollCount(r, P.dxp);
            d && gainXP(sk, a.xp * d * s);
          }
          if ((L > 0 && gainXP(sk, a.xp * r * (s ?? 1) * (profXpMul(a, L) - 1)), P.sig && a.inp))
            for (const it in a.inp) {
              const k = rollCount(r, P.sig);
              k && add(it, a.inp[it] * k);
            }
        }
      } catch (e) {
        console.warn("prof", e);
      }
      return r;
    })(doYield)));
for (const fn of ["ascend", "transcend", "doTranscend", "apotheosis"])
  if ("function" == typeof globalThis[fn])
    try {
      const o = globalThis[fn],
        w = function () {
          const before = S,
            keep = profHalve(S.prof),
            r = o.apply(this, arguments);
          return ((S === before && S.prof) || (S.prof = keep), r);
        };
      eval(`${fn} = w`);
    } catch (e) {}
const profTip = (a) => {
  const [L, f] = profProgress(a),
    P = profPerks(L),
    M = profMax(profRep(a)),
    pc = (x) => +(100 * x).toFixed(1) + "%",
    bits = [`+${pc(profXpMul(a, L) - 1)} XP`];
  (P.yld && bits.push(`${pc(P.yld)} chance of an extra item`),
    P.by && "mine" === a.st && bits.push(`${pc(P.by)} chance of bonus coal`),
    P.sig &&
      bits.push(
        a.inp
          ? `${pc(P.sig)} chance to save materials`
          : PROF_SIG[a.st]
            ? (() => {
                const it = Object.keys(a.out || {})[0],
                  R = it && profSigRecipe(a.st, it),
                  o = R ? Object.keys(R.inp).filter((k) => k !== it) : [];
                return o.length && "mine" === a.st
                  ? `${pc(P.sig)} chance of a bonus ${ITEMS[o[0]]?.name || o[0]}`
                  : `${pc(P.sig)} chance to come out ${{ mine: "as a bar", forest: "as a plank", fish: "cooked" }[a.st]}`;
              })()
            : "",
      ));
  const ms = profMs(L),
    rr = profHasRare(a.st);
  ms.rare > 1 && rr && bits.push(`×${ms.rare} rare finds`);
  const next = [
    [5, "5% chance of an extra item"],
    [15, "mine" === a.st ? "5% chance of bonus coal" : null],
    [20, "10% chance of an extra item"],
    [25, a.inp ? "2% chance to save materials" : PROF_SIG[a.st] ? "2% signature bonus" : null],
    [30, rr ? "×1.5 rare finds" : null],
    [35, "15% chance of an extra item"],
    [50, "Master: 20% extra item" + (rr ? ", ×2 rare finds" : "")],
    [75, "25% chance of an extra item"],
    [100, "Grandmaster: 30% extra item" + (rr ? ", ×3 rare finds" : "")],
  ].find(([l, n]) => n && l > L);
  return {
    L: L,
    f: f,
    M: M,
    title: ms.title,
    txt: (ms.title ? `<b class="pf-title">${ms.title}</b> · ` : "") + bits.filter(Boolean).join(" · "),
    next: next ? `Lv ${next[0]}: ${next[1]}` : L >= M ? "Max for this star (ascend for +10 levels)" : "",
  };
};
((fieldHTML = ((o) =>
  function (st) {
    let h = o.apply(this, arguments);
    try {
      h = h.replace(/(<button class="fn[^"]*"[^>]*data-id="([^"]+)"[\s\S]*?<small>[^<]*)(<\/small>)/g, (m, head, id, end) => {
        const A = ACTIONS[id],
          L = profLvl(A),
          M = profMax(A);
        return L ? `${head} <i class="fn-pf ${L >= M ? "max" : ""}">${L >= M ? "★ P" + L : "P" + L}</i>${end}` : m;
      });
    } catch (e) {}
    return h;
  })(fieldHTML)),
  (VIEWS.skill = ((o) =>
    function () {
      const h = o.apply(this, arguments);
      try {
        const t = document.createElement("template");
        t.innerHTML = h;
        const st = UI.curStation,
          cur = ACTIONS[S.target?.[st]],
          info = t.content.querySelector(".fb-info");
        if (info && cur) {
          const P = profTip(cur);
          info.insertAdjacentHTML(
            "beforeend",
            `<div class="pf-box" data-pf="${cur.id}" title="${P.next}"><span class="pf-lv">${profGroupName(cur) ? profGroupName(cur) + " p" : "P"}roficiency <b>${P.L}</b>/${P.M}</span><span class="pf-bar"><i style="width:${(100 * P.f).toFixed(1)}%"></i></span><small class="pf-perks">${P.txt}${P.next ? ` · <em>next ${P.next}</em>` : ""}</small></div>`,
          );
        }
        return (
          t.content.querySelectorAll(".var-swap").forEach((e) => e.remove()),
          t.content.querySelectorAll(".act-row[data-id]").forEach((row) => {
            const a = ACTIONS[row.dataset.id];
            if (profIsVar(a)) return void row.remove();
            const L = profLvl(a);
            L &&
              row
                .querySelector(".ar-main > b, .ar-main b")
                ?.insertAdjacentHTML("beforeend", ` <span class="pf-chip">${L >= 50 ? "★" : ""}P${L}</span>`);
          }),
          t.innerHTML
        );
      } catch (e) {
        return h;
      }
    })(VIEWS.skill)));
{
  const s = document.createElement("style");
  ((s.textContent =
    "\n.fn-pf{font-style:normal;font-weight:700;font-size:.92em;color:#2a1a04;background:linear-gradient(#ffe08a,#d89a20);border-radius:5px;padding:0 4px;margin-left:3px}\n.fn-pf.max{background:linear-gradient(#fff,#9fe0ff);color:#0a2a4a}\n.pf-box{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:2px 8px;margin-top:4px}\n.pf-lv{font-size:.78rem;color:var(--muted)}.pf-lv b{color:#ffd86a}\n.pf-bar{height:6px;border-radius:4px;background:#0a0e15;border:1px solid #000;overflow:hidden}.pf-bar i{display:block;height:100%;background:linear-gradient(#8ad8ff,#3a8ad0)}\n.pf-perks{grid-column:1/-1;font-size:.72rem;color:#9fd0ff}.pf-perks em{color:var(--muted);font-style:normal}\n.pf-title{color:#ffd86a}\n.pf-chip{display:inline-block;font-size:.68rem;font-weight:700;color:#2a1a04;background:#e8b040;border-radius:6px;padding:0 4px;vertical-align:1px}"),
    document.head.appendChild(s));
}
try {
  (profFixTargets(), (UI.force = !0), render());
} catch (e) {}
function profMigrateGroups() {
  if (!S.prof || S.profG) return;
  const out = {};
  for (const id of Object.keys(S.prof)) {
    const a = ACTIONS[id],
      k = a && profGroupKey(a);
    if (!k) continue;
    const u = (S.prof[id] * profRef(profRep(a))) / profRef(a);
    ((out[k] = Math.max(out[k] || 0, u)), delete S.prof[id]);
  }
  (Object.assign(S.prof, out), (S.profG = 1));
}
((skAscend = ((o) =>
  function (sk) {
    const before = rankOf(sk),
      r = o.apply(this, arguments);
    try {
      if (rankOf(sk) > before && S.prof)
        for (const id of Object.keys(S.prof)) {
          const a = profKeyAct(id);
          if (!a || STATIONS[a.st]?.skill !== sk) continue;
          const L = Math.floor(profLvlU(a, S.prof[id]) / 2);
          L > 0 ? (S.prof[id] = profNeed(a, L)) : delete S.prof[id];
        }
    } catch (e) {}
    return r;
  })(skAscend)),
  (liveUpdate = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        const box = document.querySelector(".pf-box[data-pf]");
        if (!box) return r;
        const a = ACTIONS[box.dataset.pf];
        if (!a) return r;
        const P = profTip(a),
          k = P.L + "|" + Math.round(1e3 * P.f);
        if (box.dataset.k === k) return r;
        ((box.dataset.k = k),
          (box.querySelector(".pf-lv b").textContent = P.L),
          (box.querySelector(".pf-bar i").style.width = (100 * P.f).toFixed(1) + "%"));
        const lvChanged = box.dataset.l !== String(P.L);
        ((box.dataset.l = P.L),
          lvChanged && ((box.querySelector(".pf-perks").innerHTML = P.txt + (P.next ? ` · <em>next ${P.next}</em>` : "")), "function" == typeof cpPerks && cpPerks()));
      } catch (e) {}
      return r;
    })(liveUpdate)));
try {
  profMigrateGroups();
} catch (e) {}
const profResizeF = () => (PROF.realK * PROF.mins50) / 20160;
function profResizeRaw() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    return !(!(raw && raw.prof && Object.keys(raw.prof).length) || raw.profV3);
  } catch (e) {
    return !1;
  }
}
((newState = ((o) =>
  function () {
    const n = o.apply(this, arguments);
    try {
      n.profV3 = 1;
    } catch (e) {}
    return n;
  })(newState)),
  (load = ((o) =>
    function () {
      const need = profResizeRaw(),
        r = o.apply(this, arguments);
      try {
        if ((profMigrateGroups(), need && S?.prof)) {
          const f = profResizeF();
          for (const k in S.prof) S.prof[k] *= f;
        }
        S && (S.profV3 = 1);
      } catch (e) {}
      return r;
    })(load)));
try {
  if (S && !S.profV3 && S.prof && Object.keys(S.prof).length) {
    const f = profResizeF();
    for (const k in S.prof) S.prof[k] *= f;
  }
  S && (S.profV3 = 1);
} catch (e) {}
setTimeout(() => {
  try {
    (profMigrateGroups(), (UI.force = !0));
  } catch (e) {}
}, 0);
//# sourceURL=prof.js
