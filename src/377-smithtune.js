"use strict";
const SMT_I = 46,
  SMT_G = 80,
  SMT_BAND = { bronze: [1, 38, 1, 48], iron: [35, 67, 46, 82], gold: [63, 94, 80, 97] },
  SMT_WEAR = { bronze: 1, iron: 46, gold: 80 },
  SMT_GEN = [
    [1, 1],
    [35, 46],
    [63, 80],
    [94, 97],
    [99, 99],
  ],
  smtGen = (L) => {
    for (let i = 1; i < SMT_GEN.length; i++)
      if (L <= SMT_GEN[i][0]) {
        const [a, x] = SMT_GEN[i - 1],
          [b, y] = SMT_GEN[i];
        return Math.round(x + ((y - x) * (L - a)) / (b - a));
      }
    return L;
  },
  smtS = (a) => Math.max(a?._s0 || 0, a?._s || 0),
  smtMetalId = (id) => {
    const m = /^(?:set_(?:melee|ranged|magic)_|rm_)?(bronze|iron|gold)_/.exec(id);
    if (m) return m[1];
    const g = /^gt_[a-z]+_(0|1|gold)$/.exec(id);
    return g ? { 0: "bronze", 1: "iron", gold: "gold" }[g[1]] : null;
  },
  smtMetalA = (a) => {
    for (const id of [...Object.keys(a.out || {}), ...Object.keys(a.inp || {})]) {
      const m = smtMetalId(id);
      if (m) return m;
    }
    return null;
  },
  SMT_DAG = (id) => /_dagger(_w\d)?$/.test(id) && !/^voidborn_/.test(id),
  smtFix = (o, k, get) => {
    try {
      Object.defineProperty(o, k, { get: get, set() {}, configurable: !0, enumerable: !0 });
    } catch (e) {}
  };
for (const a of Object.values(ACTIONS)) a && Object.keys(a.out || {}).some(SMT_DAG) && smtFix(a, "retired", () => !0);
const smtDagWalk = () => {
  const walk = (o, d) => {
    if (o && "object" == typeof o && !(d > 6))
      if (Array.isArray(o))
        for (let i = o.length - 1; i >= 0; i--) {
          const e = o[i];
          (Array.isArray(e) && "string" == typeof e[0] && SMT_DAG(e[0])) ||
          (e && "object" == typeof e && "string" == typeof e.id && SMT_DAG(e.id))
            ? o.splice(i, 1)
            : walk(e, d + 1);
        }
      else for (const k in o) walk(o[k], d + 1);
  };
  try {
    walk(MONSTERS, 0);
  } catch (e) {}
  try {
    walk(TV, 0);
  } catch (e) {}
  try {
    walk(SHOP, 0);
  } catch (e) {}
};
smtDagWalk();
try {
  newState = ((o) =>
    function () {
      const s = o.apply(this, arguments);
      try {
        "a_bronze_dagger" === s?.target?.anvil && (s.target.anvil = "a_bronze_scimitar");
      } catch (e) {}
      return s;
    })(newState);
} catch (e) {}
function smtDagMig() {
  if (!S || S.dagGone) return;
  S.dagGone = 1;
  let g = 0,
    n = 0;
  for (const [sl, id] of Object.entries(S.equip || {})) id && SMT_DAG(id) && ((S.equip[sl] = null), add(id, 1));
  try {
    for (const k of Object.values(S.kit || {})) for (const sl in k) k[sl] && SMT_DAG(k[sl]) && (add(k[sl], 1), (k[sl] = null));
  } catch (e) {}
  for (const id of Object.keys(S.bank || {}))
    if (SMT_DAG(id) && S.bank[id] > 0) {
      const q = S.bank[id];
      ((g += q * (ITEMS[id]?.value || 1)), (n += q), delete S.bank[id]);
    }
  (S.target?.anvil && SMT_DAG(Object.keys(ACTIONS[S.target.anvil]?.out || {})[0] || "") && (S.target.anvil = "a_bronze_scimitar"),
    n &&
      ((S.coins += g),
      setTimeout(() => {
        try {
          toast(`🗡️ Daggers are gone from the game: sold your ${fmt(n)} for 🪙${fmt(g)}.`, "pet", 7e3);
        } catch (e) {}
      }, 3e3)));
}
const SMT_RNG = {};
function smtRanges(m) {
  if (SMT_RNG[m]) return SMT_RNG[m];
  const g = [],
    w = [];
  for (const a of Object.values(ACTIONS))
    !a ||
      ("anvil" !== a.st && "furnace" !== a.st) ||
      smtS(a) > 0 ||
      null == a._smtO ||
      smtMetalA(a) !== m ||
      (/^work_/.test(a.id) ? w : /^bind_/.test(a.id) ? [] : g).push(a._smtO);
  return (SMT_RNG[m] = { g: [Math.min(...g), Math.max(...g)], w: w.length ? [Math.min(...w), Math.max(...w)] : [0, 1] });
}
function smtLevels() {
  for (const a of Object.values(ACTIONS)) {
    if (!a || ("anvil" !== a.st && "furnace" !== a.st) || smtS(a) > 0 || null != a._smtO) continue;
    const L = null != a._L && a._L < 9999 ? a._L : a.lvl;
    L > 0 && L < 9999 && (a._smtO = L);
  }
  for (const a of Object.values(ACTIONS)) {
    if (!a || ("anvil" !== a.st && "furnace" !== a.st) || smtS(a) > 0) continue;
    if (null == a._smtO) {
      const L = null != a._L && a._L < 9999 ? a._L : a.lvl;
      if (!(L > 0 && L < 9999)) continue;
      a._smtO = L;
    }
    const m = smtMetalA(a),
      B = m && SMT_BAND[m],
      L0 = a._smtO;
    let N = B ? Math.round(B[2] + ((B[3] - B[2]) * (Math.min(B[1], Math.max(B[0], L0)) - B[0])) / Math.max(1, B[1] - B[0])) : smtGen(L0);
    if ("iron" === m || "gold" === m) {
      const R = smtRanges(m),
        b = B[2],
        end = B[3],
        kind = /^work_/.test(a.id) ? "w" : /^bind_/.test(a.id) ? "b" : "g";
      if ("b" === kind) N = b + 9;
      else if ("w" === kind) {
        const k = +(/_w(\d)$/.exec(a.id)?.[1] || 1);
        N = Math.round(b + 11 + ((end - b - 11) * (k - 1)) / 4);
      } else N = Math.round(b + (8 * (L0 - R.g[0])) / Math.max(1, R.g[1] - R.g[0]));
    }
    if (
      ("a_bronze_scimitar" === a.id && (N = 1),
      (N = Math.max(1, Math.min(99, N))),
      a._smtN === N && Object.getOwnPropertyDescriptor(a, "lvl")?.get?._smt)
    )
      continue;
    a._smtN = N;
    const g = () => N;
    ((g._smt = 1), smtFix(a, "lvl", g), smtFix(a, "_L", g));
  }
  const cg = Object.values(ACTIONS).filter(
    (a) =>
      a &&
      "craft" === a.st &&
      0 === smtS(a) &&
      "gold" === smtMetalA(a) &&
      !/^(jw_|cr_gold_ring|cr_gold_band)/.test(a.id) &&
      !/Band|Brooch/.test(a.name || ""),
  );
  for (const a of cg)
    if (null == a._smtO) {
      const L = null != a._L && a._L < 9999 ? a._L : a.lvl;
      L > 0 && L < 9999 && (a._smtO = L);
    }
  const os = cg.map((a) => a._smtO).filter((x) => x > 0),
    lo = Math.min(...os),
    hi = Math.max(...os);
  if (os.length && lo < 80)
    for (const a of cg) {
      if (!(a._smtO > 0)) continue;
      const N = Math.round(80 + (17 * (a._smtO - lo)) / Math.max(1, hi - lo));
      if (a._smtN === N) continue;
      a._smtN = N;
      const g = () => N;
      ((g._smt = 1), smtFix(a, "lvl", g), smtFix(a, "_L", g));
    }
  for (const [id, L] of [
    ["m_iron_ore", 46],
    ["m_gold_ore", 80],
    ["a_gb_pick_2", 47],
    ["a_gb_pick_3", 81],
    ["fl_iron_arrow", 46],
  ]) {
    const a = ACTIONS[id];
    if (a && a.lvl !== L) {
      const g = () => L;
      (smtFix(a, "lvl", g), smtFix(a, "_L", g));
    }
  }
}
try {
  smtLevels();
} catch (e) {
  console.warn("smt lv", e);
}
function smtOutTiers() {
  const T = [
    [/^sandstone_(block|slab)$/, 46],
    [/^granite_(block|slab)$/, 80],
    [/^(elm_logs|elm_plank|w_elm_logs)$/, 46],
  ];
  for (const a of Object.values(ACTIONS)) {
    if (!a || smtS(a) > 0 || !(a.lvl < 9999)) continue;
    const out = Object.keys(a.out || {});
    if (1 !== out.length) continue;
    const hit = T.find(([re]) => re.test(out[0]));
    if (!hit) continue;
    const L0 = a._smtO ?? (a._smtO = a.lvl);
    if (!(L0 >= hit[1] - 6 && L0 < hit[1])) continue;
    const N = hit[1];
    if (a._smtN === N && Object.getOwnPropertyDescriptor(a, "lvl")?.get?._smt) continue;
    a._smtN = N;
    const g = () => N;
    ((g._smt = 1), smtFix(a, "lvl", g), smtFix(a, "_L", g));
  }
}
try {
  smtOutTiers();
} catch (e) {}
function smtWW() {
  const set = (a, N) => {
      if (!a || (a._smtN === N && Object.getOwnPropertyDescriptor(a, "lvl")?.get?._smt)) return;
      a._smtN = N;
      const g = () => N;
      ((g._smt = 1), smtFix(a, "lvl", g), smtFix(a, "_L", g));
    },
    by = (out, st) =>
      Object.values(ACTIONS).find((a) => a && a.out?.[out] && (!st || a.st === st) && 0 === smtS(a) && !/^(bind_|work_)/.test(a.id));
  for (const [m, B] of [
    ["iron", 46],
    ["gold", 80],
  ]) {
    for (const p of [`rm_${m}_limbs`, `rm_${m}_staffhead`, `${m}_arrowtips`]) set(by(p, "anvil"), B + 1);
    set(ACTIONS[`fl_${m}_arrow`] || by(`${m}_arrow`, "fletch"), B + 1);
    for (const w of [`rm_${m}_rbow`, `rm_${m}_mstaff`]) {
      set(by(w, "fletch"), B + 2);
      for (let k = 1; k <= 5; k++) set(ACTIONS[`work_${w}_w${k}`], B + 2 + 2 * k);
    }
  }
}
try {
  smtWW();
} catch (e) {}
const SMT_F2 = 0.15;
function smtTrim() {
  const R = {},
    rate = (st, m) => {
      const k = st + "|" + m;
      if (null != R[k]) return R[k];
      const v = [];
      for (const b of STATION_ACTIONS[st] || [])
        !(!b || b.retired || /^(bind_|work_)/.test(b.id) || (!m && smtS(b) > 0)) &&
          b.hp > 0 &&
          b.xp > 0 &&
          ((m && smtMetalA(b) !== m) || v.push((Object.getOwnPropertyDescriptor(b, "xp")?.get?._sxc ? b._sxc0 : b.xp) / b.hp));
      return (v.sort((x, y) => x - y), (R[k] = v.length ? v[v.length >> 1] : 0));
    };
  for (const a of Object.values(ACTIONS)) {
    if (!(a && /^(bind_|work_)/.test(a.id) && a.hp > 0)) continue;
    const m = smtMetalA(a);
    let r = rate(a.st, m);
    if ((r || smtS(a) > 0 || (r = rate(a.st, null)), !r)) continue;
    const X = Math.max(1, Math.round(a.hp * r * 0.15)),
      d = Object.getOwnPropertyDescriptor(a, "xp");
    if (d?.get?._smt && a._smtX === X) continue;
    (d?.get?._smt || (a._smtXp0 = a.xp), (a._smtX = X));
    const g = () => X;
    ((g._smt = 1), smtFix(a, "xp", g));
  }
}
(setTimeout(() => {
  try {
    smtTrim();
  } catch (e) {}
}, 200),
  setTimeout(() => {
    try {
      smtTrim();
    } catch (e) {}
  }, 700));
try {
  sxApply = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        smtTrim();
      } catch (e) {}
      return r;
    })(sxApply);
} catch (e) {}
try {
  globalThis.wxApply &&
    (globalThis.wxApply = ((o) =>
      function () {
        const r = o.apply(this, arguments);
        try {
          smtTrim();
        } catch (e) {}
        return r;
      })(globalThis.wxApply));
} catch (e) {}
const SMT_TOOL = (id) => /^gt_/.test(id) || /_(pickaxe|hatchet|harpoon)(_w\d)?$/.test(id);
function smtWear() {
  for (const id in ITEMS) {
    const it = ITEMS[id];
    if (!it?.slot) continue;
    const m = smtMetalId(id);
    if (!m) continue;
    let s = 0;
    try {
      s = itemStar(it) || 0;
    } catch (e) {}
    if (s > 0) continue;
    const T = SMT_WEAR[m];
    SMT_TOOL(id);
    if (it._req && "object" == typeof it._req)
      for (const k in it._req) "number" == typeof it._req[k] && it._req[k] < 9999 && SKILLS[k] && (it._req[k] = T);
    if (it.req && "object" == typeof it.req)
      for (const k in it.req) {
        if ("number" != typeof it.req[k] || it.req[k] >= 9999 || !SKILLS[k]) continue;
        let r = 0;
        try {
          r = rankOf(k) || 0;
        } catch (e) {}
        0 === r && (it.req[k] = T);
      }
    /^set_(ranged|magic)_/.test(id) && it.req && "defence" in it.req && 0 === rankOf("defence") && (it.req.defence = T);
  }
}
try {
  smtWear();
} catch (e) {}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (smtLevels(), smtWW(), smtWear());
    } catch (e) {}
    return r;
  })(applyStars);
try {
  for (const e of AT_MT) 38 === e[0] ? (e[0] = 45) : 39 === e[0] ? (e[0] = 46) : 60 === e[0] ? (e[0] = 79) : 61 === e[0] && (e[0] = 80);
} catch (e) {}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      (smtDagWalk(), smtDagMig(), smtLevels(), smtWear());
    } catch (e) {}
    return r;
  })(load);
try {
  smtDagMig();
} catch (e) {}
for (const t of [300, 1200])
  setTimeout(() => {
    try {
      (smtDagWalk(), smtLevels(), smtOutTiers(), smtWW(), smtWear(), smtTrim());
    } catch (e) {}
  }, t);
try {
  guideEntries = ((o) =>
    function () {
      return (o.apply(this, arguments) || []).filter(
        (x) => !(("string" == typeof x?.id && SMT_DAG(x.id.replace(/^a_/, ""))) || / Dagger$/.test(x?.name || "")),
      );
    })(guideEntries);
} catch (e) {}
try {
  ttLadder = function (slot) {
    if (TT_LAD[slot]) return TT_LAD[slot];
    const m = {};
    for (const t of TOOL_LADDER[slot] || []) {
      if (!t || t.cosmetic || "basic_rod" === t.id) continue;
      const r = toolRank(t.id);
      if (r < 0) continue;
      let s = 0;
      try {
        s = itemStar(t) || 0;
      } catch (e) {}
      const mt = 0 === s && smtMetalId(t.id),
        L = mt ? SMT_WEAR[mt] : (t._req && Object.values(t._req)[0]) || (t.req && Object.values(t.req)[0]) || 1,
        k = 1e3 * s + Math.min(L, 999);
      (null == m[r] || k < m[r]) && (m[r] = k);
    }
    return (TT_LAD[slot] = Object.entries(m)
      .map(([r, k]) => [+r, k])
      .sort((a, b) => a[0] - b[0]));
  };
  for (const k of Object.keys(TT_LAD)) delete TT_LAD[k];
  setTimeout(() => {
    try {
      for (const k of Object.keys(TT_LAD)) delete TT_LAD[k];
      recalc();
    } catch (e) {}
  }, 1300);
} catch (e) {}
//# sourceURL=smithtune.js
