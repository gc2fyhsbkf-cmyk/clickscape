const DR_GONE = (id) => /^pot_(might|guard|aim|focus|battle)_\d$/.test(id);
for (const a of Object.values(ACTIONS))
  if (a && Object.keys(a.out || {}).some(DR_GONE))
    try {
      Object.defineProperty(a, "retired", { get: () => !0, set() {}, configurable: !0 });
    } catch (e) {}
function fx18Mig() {
  if (!S || S.fx18) return;
  S.fx18 = 1;
  let g = 0,
    n = 0;
  for (const box of [S.bank].filter(Boolean))
    for (const id of Object.keys(box))
      DR_GONE(id) && box[id] > 0 && ((g += box[id] * Math.max(20, ITEMS[id]?.value || 0)), (n += box[id]), delete box[id]);
  try {
    if (S.potBelt) for (const k in S.potBelt) DR_GONE(S.potBelt[k]) && (S.potBelt[k] = null);
  } catch (e) {}
  try {
    if (S.combat?.pots) for (const k in S.combat.pots) DR_GONE(k) && delete S.combat.pots[k];
  } catch (e) {}
  n &&
    ((S.coins += g),
    setTimeout(() => {
      try {
        toast(`⚗️ Combat draughts are retired: sold ${fmt(n)} for 🪙${fmt(g)}.`, "pet", 7e3);
      } catch (e) {}
    }, 4500));
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      fx18Mig();
    } catch (e) {}
    return r;
  })(load);
try {
  fx18Mig();
} catch (e) {}
simulateOffline = ((o) =>
  function () {
    const away = S?.last ? (Date.now() - S.last) / 1e3 : 0,
      cap = 3600 * (offlineHours() || 0),
      r = o.apply(this, arguments);
    try {
      const extra = away - cap;
      if (!(extra > 60) || "function" != typeof TC) return r;
      const c = TC();
      let xp = 0;
      for (const [sk] of TC_STYLES) {
        const cr = c.cr[sk];
        let x = 0;
        if (cr.left > 0 && cr.n > 0) {
          const t = Math.min(cr.left, extra);
          ((x += (tcRate(sk, !0) / 3600) * t), (cr.left -= t));
        }
        if (c.self === sk && c.selfLeft > 0) {
          const t = Math.min(c.selfLeft, extra);
          ((x += (tcRate(sk, !0, !0) / 3600) * t), (c.selfLeft -= t), c.selfLeft <= 0 && ((c.selfLeft = 0), (c.self = null)));
        }
        x > 0 && (gainXP(sk, x), gainXP("health", x / 3), (xp += x));
      }
      xp > 0 &&
        setTimeout(() => {
          try {
            toast(`⛺ Your camp kept training past the offline cap: +${fmt(Math.round(xp))} combat XP.`, "pet", 6e3);
          } catch (e) {}
        }, 1500);
    } catch (e) {}
    return r;
  })(simulateOffline);
let SXC_MAX = null;
function sxCap() {
  if (!SXC_MAX) {
    SXC_MAX = {};
    for (const a of Object.values(ACTIONS)) {
      if (!a || a.retired || (a._s ?? 0) > 0 || /^(bind_|work_|hx_)/.test(a.id) || !(a.hp > 0) || !(a.xp > 0)) continue;
      const sk = STATIONS[a.st]?.skill;
      sk && (SXC_MAX[sk] = Math.max(SXC_MAX[sk] || 0, a.xp / a.hp));
    }
  }
  let n = 0;
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || !((a._s ?? 0) > 0) || /^(bind_|work_|hx_)/.test(a.id) || !(a.hp > 0)) continue;
    const sk = STATIONS[a.st]?.skill,
      mx = SXC_MAX[sk];
    if (!mx) continue;
    const d = Object.getOwnPropertyDescriptor(a, "xp"),
      raw = d?.get?._sxc ? a._sxc0 : a.xp,
      cap = a.hp * mx * starMult(a._s);
    if (!(raw > cap)) continue;
    d?.get?._sxc || (a._sxc0 = raw);
    const X = Math.round(cap),
      g = () => X;
    g._sxc = 1;
    try {
      (Object.defineProperty(a, "xp", {
        get: g,
        set(v) {
          a._sxc0 = v;
        },
        configurable: !0,
        enumerable: !0,
      }),
        n++);
    } catch (e) {}
  }
  return n;
}
setTimeout(() => {
  try {
    sxCap();
  } catch (e) {}
}, 900);
try {
  applyStars = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        sxCap();
      } catch (e) {}
      return r;
    })(applyStars);
} catch (e) {}
const STEEL_VK = 5.4;
for (const id of Object.keys(ITEMS)) {
  if (!/(^|_)steel(_|$)/.test(id)) continue;
  const it = ITEMS[id];
  if (!it || Object.getOwnPropertyDescriptor(it, "value")?.get) continue;
  let base = it.value || 0;
  if (base > 0)
    try {
      Object.defineProperty(it, "value", {
        get: () => Math.round(5.4 * base),
        set(v) {
          base = v;
        },
        configurable: !0,
        enumerable: !0,
      });
    } catch (e) {}
}
const PACE_T = (k) => Math.pow(0.9, k);
let PACE_K = null;
function paceSim(sk, k) {
  const T = xpT(sk),
    A = Object.values(ACTIONS).filter(
      (a) => a && !a.retired && STATIONS[a.st]?.skill === sk && a.hp > 0 && a.xp > 0 && !/^(hx_|bind_|work_)/.test(a.id),
    ),
    tools = (AC_TIERS?.[sk] || []).map((t) => ({ m: t.mult || 1, s: (t._star ?? itemStar(t)) || 0, L: (t._req || {})[sk] || 1 }));
  let hrs = 0;
  for (let L = 1; L < 99; L++) {
    let f = 0;
    for (const a of A) (a._s ?? 0) > k || (a._L ?? a.lvl) > L || (f = Math.max(f, a.xp / a.hp));
    if (!f) return NaN;
    let tp = 1;
    for (const t of tools) (t.s < k || (t.s === k && t.L <= L)) && (tp = Math.max(tp, t.m));
    hrs += (T[L + 1] - T[L]) / (f * tp * starMult(k) * starMult(k) * kOf(sk, k));
  }
  return hrs;
}
function paceBuild() {
  const P = {};
  for (const sk of SKILL_ORDER) {
    if (CB_STAR.includes(sk) || "bosshunter" === sk || !(SKILL_STATIONS?.[sk] || []).length) continue;
    const h0 = paceSim(sk, 0);
    if (h0 > 0) {
      P[sk] = [1];
      for (let k = 1; k <= 18; k++) {
        const hk = paceSim(sk, k);
        P[sk][k] = hk > 0 ? (kOf(sk, k) * (hk / h0)) / PACE_T(k) : kOf(sk, k);
      }
    }
  }
  PACE_K = P;
}
(setTimeout(() => {
  try {
    paceBuild();
  } catch (e) {
    console.warn("pace", e);
  }
}, 9500),
  (gainXP = ((o) =>
    function (sk, x) {
      try {
        const k = rankOf(sk),
          P = PACE_K?.[sk];
        if (k > 0 && P && P[k] > 0) {
          const cur = kOf(sk, k);
          cur > 0 && (x *= P[k] / cur);
        }
      } catch (e) {}
      return o.call(this, sk, x);
    })(gainXP)));
try {
  const i = TRANS_PERKS.findIndex((p) => "devotion" === p.id);
  i >= 0 && TRANS_PERKS.splice(i, 1);
} catch (e) {}
try {
  for (const a of Object.values(ACTIONS))
    a && a.out?.prayer_potion && Object.defineProperty(a, "retired", { get: () => !0, set() {}, configurable: !0 });
  for (const k in SHOP) Array.isArray(SHOP[k]) && (SHOP[k] = SHOP[k].filter((x) => "prayer_potion" !== x?.id));
} catch (e) {}
function fx18bMig() {
  if (!S || S.fx18b) return;
  S.fx18b = 1;
  const r = S.trans?.perks?.devotion || 0;
  if (r > 0) {
    let sh = 0;
    for (let e = 0; e < r; e++) sh += 1 + e;
    ((S.trans.shards = (S.trans.shards || 0) + sh),
      delete S.trans.perks.devotion,
      setTimeout(() => {
        try {
          toast(`🙏 The Devotion perk is gone: ${sh} divine shards refunded.`, "pet", 6e3);
        } catch (e) {}
      }, 5e3));
  }
  const n = S.bank?.prayer_potion || 0;
  n > 0 && ((S.coins += 900 * n), delete S.bank.prayer_potion);
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      fx18bMig();
    } catch (e) {}
    return r;
  })(load);
try {
  fx18bMig();
} catch (e) {}
//# sourceURL=fixes18.js
