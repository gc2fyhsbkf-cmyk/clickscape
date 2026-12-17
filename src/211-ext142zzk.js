"use strict";
const LT_POOL2 = {};
for (const [t, e] of Object.entries(LT_POOL)) LT_POOL2[t] = { melee: [...e.melee], ranged: [...e.ranged], magic: [...e.magic] };
for (const t of Object.values(ITEMS)) {
  if (!t || t.id.includes("__") || t.cosmetic || t.outfit || t.rare || t.untradeable || !LT_SLOTS.has(t.slot) || "tool" === t.cat || t.twOf)
    continue;
  if (!t.eqTier && !metalFam(t)) continue;
  const e = ltClass(t);
  if ("melee" === e) continue;
  const o = Math.max(1, Math.round(itemTier(t))),
    n = (LT_POOL2[o] ||= { melee: [], ranged: [], magic: [] });
  n[e].includes(t.id) || n[e].push(t.id);
}
const ltPick = (t, e) => {
    for (let o = t; o >= 1; o--) {
      const t = LT_POOL2[o]?.[e];
      if (t?.length) return t;
    }
    return [];
  },
  LT_NEED = {};
let LT_NEED_ON = !1;
const LT_SET = ["full_helm", "platebody", "platelegs", "kiteshield", "scimitar"];
function ltNeedAll() {
  if (LT_NEED_ON || ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on)) return;
  LT_NEED_ON = !0;
  const t = S,
    e = OFF,
    o = {};
  for (const t in KT) o[t] = KT[t].slice();
  const n = PACE_KEY;
  OFF = !0;
  try {
    ((S = newState({})), (S.rank ||= {}), (S.equip ||= {}), t.trans?.count && (S.trans = { count: t.trans.count, shards: 0, perks: {} }));
    const e = metalLadder(),
      o = ltTop(),
      n = ["attack", "strength", "defence", "health", "prayer", "ranged", "magic"],
      l = [];
    for (let t = 1; t <= o; t++) {
      const o = T2METAL[t];
      o && ITEMS[o + "_platebody"] && l.push([t, o, e.gear[o] ?? 0]);
    }
    const lvOf = (t) => Math.min(99, Math.max(10, 10 * Math.round((t.lvl || 1) / 10))),
      s = {};
    for (const t of MONSTERS) ltOk(t) && (s[lvOf(t)] ||= []).push(t);
    for (const [t, e] of Object.entries(s))
      for (const [o, s, c] of l) {
        const l = e.filter((t) => null == LT_NEED[t.id]);
        if (!l.length) break;
        for (const e of n) ((S.rank[e] = Math.min(c, 10)), (S.xp[e] = xpT(e)[+t]));
        refreshLevels();
        for (const t of Object.keys(S.equip)) S.equip[t] = null;
        for (const t of LT_SET) {
          const e = `${s}_${t}`;
          ITEMS[e] && (S.equip[ITEMS[e].slot] = e);
        }
        ((S.combat.style = "attack"), (S.combat.food = FOODS[0]), ((S.combat.boost ||= {}).dragonward = 1e9), recalc());
        for (const t of l)
          try {
            const e = fightCalc(t, "attack");
            e && e.dps > 0 && e.ttk <= 120 && (e.survive === 1 / 0 || e.survive >= e.ttk) && (LT_NEED[t.id] = o);
          } catch (t) {}
      }
    for (const t of MONSTERS) null == LT_NEED[t.id] && ltOk(t) && (LT_NEED[t.id] = Math.min(o, Math.max(1, Math.round(LT_BASE_T(t)))));
  } catch (t) {
    console.warn("ltNeed", t);
  } finally {
    ((S = t), (OFF = e));
    for (const t in o) KT[t] = o[t];
    PACE_KEY = n;
    try {
      (refreshLevels(), applyCaps(), applyStars(), recalc());
    } catch (t) {}
  }
}
const ltNeed = (t, e) => {
  const o = LT_NEED[t.id] ?? Math.max(1, Math.round(LT_BASE_T(t) - 1));
  return Math.max(1, Math.min(ltTop(), Math.round(o + 1.5 * (e ?? t.tierV ?? 0))));
};
function ltRowsBase(t, e) {
  ltNeedAll();
  const o = ltNeed(t, e),
    n = ltRnd(t.id + "|" + o),
    l = [],
    s = !!t.boss;
  for (const t of ["melee", "ranged", "magic"]) {
    const e = ltPick(o, t);
    e.length && l.push([e[Math.floor(n() * e.length)], s ? 0.004 : 0.001, 1, 1]);
  }
  {
    const t = ["melee", "ranged", "magic"][Math.floor(3 * n())],
      e = ltPick(Math.min(ltTop(), o + 1), t).filter((t) => !l.some((e) => e[0] === t));
    e.length && l.push([e[Math.floor(n() * e.length)], s ? 0.001 : 2e-4, 1, 1]);
  }
  const c = Math.max(1, o - 1),
    r = T2METAL[c] || T2METAL[1],
    a = Math.max(0, MT_METALS.indexOf(r)),
    i = ["pickaxe", "hatchet", "rod"][Math.floor(3 * n())],
    f = ITEMS[`mt_${i}_${a}`] ? `mt_${i}_${a}` : ITEMS[`mt_pickaxe_${a}`] ? `mt_pickaxe_${a}` : null;
  f && l.push([f, s ? 0.01 : 1 / 400, 1, 1]);
  for (const t of l) t._gl = 1;
  return l;
}
((ltRows = ((t) =>
  function (e, o) {
    const n = t.apply(this, arguments),
      l = n.findIndex((t) => /^mt_/.test(t[0]));
    if (l < 0) return n;
    const s = +n[l][0].split("_").pop(),
      c = ["pickaxe", "hatchet", "rod", ...TOOLS2.map((t) => t[0])];
    let r = 0;
    for (const t of e.id) r = (31 * r + t.charCodeAt(0)) >>> 0;
    const a = c[r % c.length],
      i = c[(r >>> 7) % c.length] === a ? c[((r % c.length) + 5) % c.length] : c[(r >>> 7) % c.length],
      idOf = (t) => (ITEMS[`mt_${t}_${s}`] ? `mt_${t}_${s}` : ITEMS[`gt_${t}_${s}`] ? `gt_${t}_${s}` : null),
      f = n[l][1],
      _ = n.filter((t, e) => e !== l);
    for (const t of [a, i]) {
      const e = idOf(t);
      if (e) {
        const t = [e, f, 1, 1];
        ((t._gl = 1), _.push(t));
      }
    }
    return _;
  })(ltRowsBase)),
  (ltApply = ((t) =>
    function (e) {
      const o = t.apply(this, arguments);
      try {
        if (!e.boss && ltOk(e) && e.drops) {
          const t = ltNeed(e);
          e.drops = e.drops.filter((e) => {
            if (e._gl) return !0;
            const o = ITEMS[e[0]];
            return !(o?.slot && LT_SLOTS.has(o.slot) && !o.cosmetic && itemTier(o) > t + 2);
          });
        }
      } catch (t) {}
      return o;
    })(ltApply)));
let LT_NEED_T = 0;
const ltNeedRun = () => {
  try {
    if (!(LT_NEED_ON || ("undefined" != typeof BOOT_DEFER && BOOT_DEFER.on) || LT_NEED_BUSY)) {
      LT_NEED_BUSY = !0;
      try {
        ltNeedAll();
        for (const t of MONSTERS) t._glk = null;
        ltAll();
      } finally {
        LT_NEED_BUSY = !1;
      }
    }
  } catch (t) {
    console.warn("loot2", t);
  }
};
paceApply = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    return (
      LT_NEED_ON ||
        LT_NEED_T ||
        (LT_NEED_T = setTimeout(() => {
          ((LT_NEED_T = 0), ltNeedRun());
        }, 400)),
      e
    );
  })(paceApply);
let LT_NEED_BUSY = !1;
gearBoot = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      let t = 0;
      for (const [e] of TOOLS2) {
        if (S.equip[e]) continue;
        const o = `gt_${e}_0`;
        if (!ITEMS[o]) continue;
        Object.keys(S.bank).find((t) => ITEMS[t]?.slot === e && have(t) && reqOk(ITEMS[t].req)) || ((S.equip[e] = o), t++);
      }
      t &&
        (recalc(),
        setTimeout(
          () => toast(`🧰 ${t} empty tool slot${t > 1 ? "s" : ""} got the Rusty tool every new game starts with.`, "rare", 6e3),
          3e3,
        ));
    } catch (t) {}
    return e;
  })(gearBoot);
//# sourceURL=ext142zzk.js
