"use strict";
const LT_PIECES = ["full_helm", "platebody", "platelegs", "kiteshield", "scimitar"],
  LT_ORDER = [
    "bronze",
    "iron",
    "gold",
    "steel",
    "bluesteel",
    "ancientmetal",
    "volcanic",
    "dusksteel",
    "dragon",
    "primal",
    "void",
    "ascended",
    "exalted",
    "divine",
    "eternal",
    "godforged",
    "starmetal",
    "voidsteel",
    "primordial",
  ];
let LT_RUNGS = null;
const LT_RUNG = {};
function ltRungs() {
  const t = metalLadder(),
    e = [];
  for (const o of LT_ORDER) {
    const n = t.gear[o];
    null == n ||
      n > 10 ||
      !ITEMS[`${o}_platebody`] ||
      e.push({
        m: o,
        gild: !1,
        star: n,
        tier: itemTier(ITEMS[`${o}_platebody`]),
        set: LT_PIECES.map((t) => `${o}_${t}`).filter((t) => ITEMS[t]),
      });
  }
  for (const [t, o] of Object.entries("undefined" != typeof GILD ? GILD : {})) {
    const n = ACTIONS[o.find((t) => /platebody/.test(t)) || o[0]];
    n &&
      !n.retired &&
      e.push({
        m: t,
        gild: !0,
        star: n._s,
        tier: itemTier(ITEMS[`gild_${t}_platebody`] || ITEMS[Object.keys(n.out)[0]]),
        set: LT_PIECES.map((e) => `gild_${t}_${e}`).filter((t) => ITEMS[t]),
      });
  }
  return (e.sort((t, e) => t.star - e.star || t.tier - e.tier), e);
}
let LTM_MEMO = null;   // v14.58: one lookup per metal per table rebuild (it scanned all ~5,000 items every call)
let LTM_ALL = null, LTM_N = -1;
const ltMelee = (t) => {
  if (LTM_MEMO) return (LTM_MEMO[t] ||= ltMelee0(t));
  const n = Object.keys(ITEMS).length;
  if (n !== LTM_N) ((LTM_ALL = {}), (LTM_N = n));
  return (LTM_ALL[t] ||= ltMelee0(t));
};
const ltMelee0 = (t) =>
  Object.keys(ITEMS).filter((e) => e.startsWith(t + "_") && metalOfId(e) === t && ltStd(ITEMS[e]) && "melee" === ltClass(ITEMS[e]));
function ltRungOf(t, e) {
  LT_NEED_ON || ltNeedAll();
  const o = LT_RUNGS || ltRungs();
  let n = LT_RUNG[t.id] ?? 0;
  const l = e ?? t.tierV ?? 0;
  if (l > 0) {
    const t = o[n].tier + 1.5 * l;
    for (; n + 1 < o.length && o[n + 1].tier <= t + 0.01;) n++;
  }
  return Math.min(n, o.length - 1);
}
ltNeedAll = function () {
  if (LT_NEED_ON || ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on)) return;
  LT_NEED_ON = !0;
  const t = S,
    e = OFF,
    o = {};
  for (const t in KT) o[t] = KT[t].slice();
  const n = PACE_KEY;
  LT_RUNGS = ltRungs();
  for (const t in LT_NEED) delete LT_NEED[t];
  for (const t in LT_RUNG) delete LT_RUNG[t];
  OFF = !0;
  try {
    ((S = newState({})), (S.rank ||= {}), (S.equip ||= {}), t.trans?.count && (S.trans = { count: t.trans.count, shards: 0, perks: {} }));
    const e = ["attack", "strength", "defence", "health", "prayer", "ranged", "magic"],
      lvOf = (t) => Math.min(99, Math.max(10, 10 * Math.round((t.lvl || 1) / 10))),
      o = {};
    for (const t of MONSTERS) ltOk(t) && (o[lvOf(t)] ||= []).push(t);
    for (const t of LT_RUNGS) {
      for (const o of e) S.rank[o] = Math.min(t.star, 10);
      try {
        applyStars();
      } catch (t) {}
      t.wear = Math.max(
        1,
        ...t.set.map((t) =>
          Math.max(
            0,
            ...Object.entries(ITEMS[t].req || {})
              .filter(([t, e]) => SKILLS[t] && "number" == typeof e && e < LOCK)
              .map(([, t]) => t),
          ),
        ),
      );
    }
    for (const [t, n] of Object.entries(o))
      LT_RUNGS.forEach((o, l) => {
        const r = n.filter((t) => null == LT_RUNG[t.id]);
        if (!r.length) return;
        const s = Math.min(XPC_TOPN || 99, Math.max(+t, o.wear || 1));
        for (const t of e) ((S.rank[t] = Math.min(o.star, 10)), (S.xp[t] = xpT(t)[s]));
        refreshLevels();
        for (const t of Object.keys(S.equip)) S.equip[t] = null;
        for (const t of o.set) S.equip[ITEMS[t].slot] = t;
        ((S.combat.style = "attack"), (S.combat.food = FOODS[0]), ((S.combat.boost ||= {}).dragonward = 1e9), recalc());
        for (const t of r)
          try {
            const e = fightCalc(t, "attack");
            e && e.dps > 0 && e.ttk <= 120 && (e.survive === 1 / 0 || e.survive >= e.ttk) && (LT_RUNG[t.id] = l);
          } catch (t) {}
      });
    for (const t of MONSTERS)
      if (null == LT_RUNG[t.id] && ltOk(t)) {
        const e = LT_BASE_T(t);
        let o = 0;
        (LT_RUNGS.forEach((t, n) => {
          t.tier <= e + 0.25 && (o = n);
        }),
          (LT_RUNG[t.id] = o));
      }
    for (const t in LT_RUNG) LT_NEED[t] = LT_RUNGS[LT_RUNG[t]].tier;
  } catch (t) {
    console.warn("ltNeed3", t);
  } finally {
    ((S = t), (OFF = e));
    for (const t in o) KT[t] = o[t];
    PACE_KEY = n;
    try {
      (refreshLevels(), applyCaps(), applyStars(), recalc());
    } catch (t) {}
  }
};
const ltKind = (t) => {
    if (t.boss) return "normal";
    const e = ltRnd(t.id + "|kind")();
    return e < 0.7 ? "normal" : e < 0.9 ? "poor" : "chase";
  },
  ltDropMetal = (t) => t.m;
((ltRows = function (t, e) {
  const o = LT_RUNGS || ltRungs(),
    n = ltRungOf(t, e),
    l = ltKind(t),
    r = !!t.boss,
    s = "poor" === l ? Math.max(0, n - 1) : n,
    a = o[s],
    i = ltRnd(t.id + "|" + s),
    c = [],
    pick = (t) => (t.length ? t[Math.floor(i() * t.length)] : null),
    f = pick(ltMelee(ltDropMetal(a)));
  f && c.push([f, r ? 0.004 : 0.001, 1, 1]);
  for (const t of ["ranged", "magic"]) {
    const e = pick(ltPick(Math.max(1, Math.floor(a.tier + 0.01)), t));
    e && c.push([e, r ? 0.004 : 0.001, 1, 1]);
  }
  const up = (t, e) => {
      let n = e,
        l = 0;
      for (; n + 1 < o.length;) if ((n++, !o[n].gild && o[n].m !== a.m && (l++, l === t))) return o[n];
      return null;
    },
    d = up(1, n);
  if (d) {
    const t = pick(ltMelee(d.m).filter((t) => !c.some((e) => e[0] === t)));
    t && c.push([t, r ? 0.001 : 2e-4, 1, 1]);
  }
  if ("chase" === l) {
    const t = up(2, n) || up(1, n);
    if (t) {
      const e = pick(ltMelee(t.m).filter((t) => !c.some((e) => e[0] === t)));
      if (e) {
        const t = [e, 4e-5, 1, 1];
        ((t._chase = 1), c.push(t));
      }
    }
  }
  const _ = o[Math.max(0, s - 1)],
    h = Math.max(0, MT_METALS.indexOf(_.m)),
    p = ["pickaxe", "hatchet", "rod", ...TOOLS2.map((t) => t[0])];
  let T = 0;
  for (const e of t.id) T = (31 * T + e.charCodeAt(0)) >>> 0;
  const u = p[T % p.length],
    S = p[(T >>> 7) % p.length] === u ? p[((T % p.length) + 5) % p.length] : p[(T >>> 7) % p.length];
  for (const t of [u, S]) {
    const e = ITEMS[`mt_${t}_${h}`] ? `mt_${t}_${h}` : ITEMS[`gt_${t}_${h}`] ? `gt_${t}_${h}` : null;
    e && c.push([e, r ? 0.01 : 1 / 400, 1, 1]);
  }
  for (const t of c) t._gl = 1;
  return c;
}),
  (ltApply = ((t) =>
    function (e) {
      const o = t.apply(this, arguments);
      try {
        if (ltOk(e) && e.drops && !e._poor && "poor" === ltKind(e)) {
          e._poor = 1;
          for (const t of e.drops) !t._gl && t[1] < 1 && (t[1] = Math.min(1, 1.5 * t[1]));
        }
      } catch (t) {}
      return o;
    })(ltApply)),
  (tdApply = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        ((LT_NEED_ON = !1), (LT_RUNGS = null), ltNeedAll());
        for (const t of MONSTERS) t._glk = null;
        ltAll();
      } catch (t) {
        console.warn("loot3", t);
      }
      return e;
    })(tdApply)));
//# sourceURL=ext142zzn.js
