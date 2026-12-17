"use strict";
const SP_TOP = 98,
  SP_TAP = 1.4,
  SP_MOVE = { steel: 1, bluesteel: 2, dusksteel: 6 },
  SP_SKIP = new Set(["field", "pasture"]),
  SP_GAP = 8,
  spCap = () => ("function" == typeof tdCap ? tdCap() : 99),
  spEll = (t) => ("function" == typeof XPC_ELL ? XPC_ELL(t) : t),
  spKey = (t) => t._spo ?? 1e7 * t._s + 1e4 * (t._s0 ?? t._s) + t._L;
let SP_MIGRATED = !1,
  SP_OLD = null,
  SP_Q0 = 1,
  SP_PASS = !1,
  SP_POS = null,
  SP_N = -1,
  SP_MOVED = !1,
  STAR_K = [],
  XPT_OLD = null,
  SP_LOG = [];
const spRoot = (t) => {
    let e = t,
      n = 0;
    for (; e && n++ < 5;) {
      const t = VAR_OF[e.id] || e.variantOf;
      if (!t || !ACTIONS[t] || t === e.id) break;
      e = ACTIONS[t];
    }
    return e || t;
  },
  spSkill = (t) => STATIONS[t?.st]?.skill;
function spMoveMetals() {
  if (SP_MOVED) return;
  SP_MOVED = !0;
  const t = {};
  for (const e of Object.values(ACTIONS)) e && (t[spRoot(e).id] ||= []).push(e);
  const isMetal = (t, e) => ["furnace", "anvil", "mine"].includes(t.st) && Object.keys(t.out || {}).some((t) => t.startsWith(e + "_")),
    e = new Set(),
    n = new Set(),
    shift = (o, s) => {
      const i = s - (o._s ?? 0);
      if (i) {
        for (const e of t[o.id] || [o]) "number" != typeof e._s || e.retired || (e._s = Math.max(0, e._s + i));
        e.add(o.id);
        for (const t in o.out || {}) n.add(t);
      }
    };
  for (const [e, n] of Object.entries(SP_MOVE)) {
    for (const o in t) {
      const t = ACTIONS[o];
      t && !t.retired && "number" == typeof t._s && t._s < 11 && isMetal(t, e) && shift(t, n);
    }
    const o = (METALS || []).find((t) => t.id === e);
    o && (o._s = n);
  }
  const starOf = (t) => {
    let e = 1 / 0;
    for (const n of Object.values(ACTIONS))
      n && !n.retired && !n.fill && spRoot(n) === n && n.out?.[t] && "number" == typeof n._s && (e = Math.min(e, n._s));
    return e;
  };
  for (let o = 0; o < 6; o++) {
    let o = !1;
    const s = {};
    for (const t of n) s[t] = starOf(t);
    for (const i in t) {
      const t = ACTIONS[i];
      if (!t || t.retired || e.has(i) || "number" != typeof t._s || !t.inp) continue;
      let l = 0;
      for (const e in t.inp) n.has(e) && isFinite(s[e]) && (l = Math.max(l, s[e]));
      l > t._s && (SP_LOG.push(`${t.name} ★${t._s}→★${l}`), shift(t, l), (o = !0));
    }
    if (!o) break;
  }
  const o = ACTIONS.m_steel_rock,
    s = ACTIONS.m_iron_ore;
  if (o && s) {
    const t = o._s ?? 0;
    if (((o._s = Math.max(1, t + 1)), !ACTIONS.m_iron_rich)) {
      const e = { ...o };
      for (const t of ["_lock", "_req", "hpOld", "xpOld", "_s0", "_g", "bonus"]) delete e[t];
      (Object.assign(e, {
        id: "m_iron_rich",
        name: "Rich Ferrous Rock",
        out: { iron_ore: 2 },
        hp: 2 * s.hp,
        _s: t,
        variantOf: s.id,
        icon: s.icon,
      }),
        A7(e),
        (VAR_OF[e.id] = s.id),
        (VARS[s.id] ||= []).push(e.id));
    }
  }
}
tdLayout = ((t) =>
  function () {
    globalThis.__ladDirty = !0;
    try {
      spMoveMetals();
    } catch (t) {
      console.warn("spMove", t);
    }
    const e = t.apply(this, arguments);
    try {
      spBuild();
    } catch (t) {
      console.warn("spBuild", t);
    }
    return e;
  })(tdLayout);
{
  const t = ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "tier"];
  for (const e of Object.keys(ITEMS)) {
    if (!/^steel_/.test(e) || !ITEMS[e].slot) continue;
    const n = ITEMS[e],
      o = ITEMS["gold_" + e.slice(6)];
    if (o?.slot)
      for (const e of t) {
        const t = n[e],
          s = o[e];
        (null == t && null == s) || ((n[e] = s), (o[e] = t));
      }
    else {
      "number" == typeof n.tier && (n.tier = 3.5);
      for (const t of ["atk", "str", "def", "ratk", "rstr", "matk"])
        "number" == typeof n[t] && n[t] > 0 && (n[t] = Math.round(1.15 * n[t] * 10) / 10);
    }
  }
  for (const t of Object.keys(ITEMS)) /^(steel|gold)_/.test(t) && delete ITEMS[t]._star;
  T2METAL[3] = "gold";
  for (const t of [LT_POOL, "undefined" != typeof LT_POOL2 ? LT_POOL2 : null]) {
    if (!t) continue;
    const e = [];
    for (const [n, o] of Object.entries(t)) for (const t in o) o[t] = o[t].filter((n) => !/^(steel|gold)_/.test(n) || (e.push([n, t]), !1));
    for (const [n, o] of e) {
      const e = /^gold_/.test(n) ? 3 : 4,
        s = (t[e] ||= { melee: [], ranged: [], magic: [] });
      (s[o] ||= []).includes(n) || s[o].push(n);
    }
  }
}
function spPadClear() {
  globalThis.__ladDirty = !0;
  for (const t of Object.keys(ACTIONS)) {
    const e = ACTIONS[t];
    if (!e?.pad) continue;
    delete ACTIONS[t];
    const n = STATION_ACTIONS[e.st],
      o = n ? n.indexOf(e) : -1;
    o >= 0 && n.splice(o, 1);
    const s = VAR_OF[t];
    (delete VAR_OF[t], s && VARS[s] && ((VARS[s] = VARS[s].filter((e) => e !== t)), VARS[s].length || delete VARS[s]));
  }
}
function spPad(t, e, n, o) {
  const s = [t, ...(VARS[t.id] || []).map((t) => ACTIONS[t]).filter(Boolean)],
    i = "fish" === t.st || "thieve" === t.st || !!t.spot || !!t.thieve,
    l = s.map((e) => multOf(e, t)).filter(Boolean),
    r = l.length ? Math.max(...l) + 1 : 2,
    a = { ...t };
  for (const t of ["_lock", "_req", "hpOld", "xpOld", "base", "_spread", "_s0", "_g", "fluxed", "bonus"]) delete a[t];
  Object.assign(a, {
    id: `pad_${t.id}_${e}_${n}`,
    pad: !0,
    variantOf: t.id,
    _s: e,
    _L: t._L,
    _E: t._L,
    lvl: t._L,
    _spo: o + 0.5 + 0.001 * n,
  });
  const c = (t.name.match(/^(\p{Extended_Pictographic}️?\s*)/u) || [""])[0],
    _ = t.name
      .slice(c.length)
      .replace(/\s×\d+$/, "")
      .replace(/^(Busy|Crowded|Guarded|Royal|Rich|Richer|Lavish|Lush) /, "");
  if (i) {
    const t = s.filter((t) => t.pad).length;
    ((a.name = `${c}${FILL_WORDS[Math.min(t + 1, FILL_WORDS.length - 1)]} ${_}`), a.spot && (a.spot = a.spot.map((t) => t.slice())));
  } else
    ((a.inp = scaleQ2(t.inp, r)),
      (a.out = scaleQ2(t.out, r)),
      (a.hp = t.hp * r),
      (a.name = t.inp && Object.keys(t.inp).length ? `${c}${_} ×${r}` : `${c}${FILL_WORDS[Math.min(r - 2, FILL_WORDS.length - 1)]} ${_}`));
  return (a.thieve && (a.thieve = { ...a.thieve }), A7(a), (VAR_OF[a.id] = t.id), (VARS[t.id] ||= []).push(a.id), a);
}
itemTier = ((t) =>
  function (e) {
    try {
      const t = (e?.mtOf && ITEMS[e.mtOf]) || (e?.base && ITEMS[e.base]) || e;
      if (t && !t.eqTier && metalFam(t)) {
        const e = metalOfId(t.id);
        if ("gold" === e) return tierG(3);
        if ("steel" === e) return tierG(3.5);
      }
    } catch (t) {}
    return t.apply(this, arguments);
  })(itemTier);
let SP_PADS = 0;
function spBuild() {
  spPadClear();
  try {
    spGilded();
  } catch (t) {
    console.warn("gild", t);
  }
  const t = spCap(),
    e = t - 1,
    n = Math.ceil(e / 8);
  ((SP_POS = []), (SP_PADS = 0));
  const o = {};
  for (const e of Object.values(ACTIONS)) {
    if (
      !e ||
      e.retired ||
      e.star ||
      e.crate ||
      e.fill ||
      "number" != typeof e._L ||
      null == e._s ||
      e._L > t ||
      !(e.hp > 0) ||
      SP_SKIP.has(e.st)
    )
      continue;
    const n = spSkill(e);
    n && !PACE_CB.has(n) && "farming" !== n && (o[n] ||= []).push(e);
  }
  for (let t = 0; t <= 14; t++) {
    const s = new Map();
    SP_POS[t] = s;
    for (const i of Object.values(o)) {
      let o = i.filter((e) => e._s <= t);
      if (!o.length) continue;
      let l = [...new Set(o.map(spKey))].sort((t, e) => t - e);
      if (t <= 10 && l.length < n) {
        const e = l.filter((t) => !o.some((e) => e.pad && spKey(e) === t)),
          s = n - l.length;
        for (let n = 0; n < s; n++) {
          const l = e[Math.min(e.length - 1, Math.floor(((n + 0.5) * e.length) / s))],
            r = o.find((t) => spKey(t) === l && !t.gild) || o.find((t) => spKey(t) === l),
            a = spRoot(r);
          if (!a || a.crate) continue;
          const c = spPad(a, t, n, l);
          (i.push(c), SP_PADS++);
        }
        ((o = i.filter((e) => e._s <= t)), (l = [...new Set(o.map(spKey))].sort((t, e) => t - e)));
      }
      const r = l.length,
        a = new Map(l.map((t, n) => [t, 1 + Math.floor((n * e) / r)]));
      for (const t of o) s.set(t, a.get(spKey(t)));
    }
  }
  ((SP_N = Object.keys(ACTIONS).length), (SP_OLD = null), (SP_SMITH = null));
}
const spOn = () => !SP_PASS && !!SP_POS,
  spPos = (t, e) => (spOn() ? (SP_POS?.[Math.min(14, e)]?.get(t) ?? null) : null),
  spFresh = () => {
    SP_POS && SP_N !== Object.keys(ACTIONS).length && spBuild();
  };
ladderL = ((t) =>
  function (e, n) {
    const o = spPos(e, n || 0);
    return null != o ? o : t.apply(this, arguments);
  })(ladderL);
const spLine = (t, e) => ((STAR_K[Math.min(14, t)] || 1) * xpTierRate(0, spEll(e))) / 60 / XPTR.P;
function spApply() {
  if (spOn() && S?.xp) {
    spFresh();
    for (const t of Object.values(ACTIONS)) {
      if (!t || t.retired || t.star) continue;
      const e = spSkill(t);
      if (!e || PACE_CB.has(e)) continue;
      const n = rankOf(e),
        o = spPos(t, n);
      if (null == o) continue;
      ((t.lvl = o), (t._lock = !1));
      const s = Math.max(1, Math.round(spLine(n, o) * t.hp * 10) / 10);
      ((t.xp = s),
        t.thieve && (t.thieve = { ...t.thieve, xp: s }),
        t.rooftop_course && (t.rooftop_course = { ...t.rooftop_course, xp: s }));
    }
  }
}
function spCalib(t) {
  if (!SP_POS || !XPT_OLD) return;
  const e = spCap(),
    n = "function" == typeof tcount && tcount(),
    o = spEll,
    w = (t) => Math.pow(XPC.spread, (o(t) - 50) / 98),
    g = (t) => xpTierRate(0, o(t)),
    s = {};
  for (const t of Object.values(ACTIONS)) {
    if (
      !t ||
      t.retired ||
      t.star ||
      t.crate ||
      t.fill ||
      "number" != typeof t._L ||
      null == t._s ||
      t._L > e ||
      !(t.hp > 0) ||
      SP_SKIP.has(t.st)
    )
      continue;
    const n = spSkill(t);
    n && !PACE_CB.has(n) && "farming" !== n && (s[n] ||= []).push(t);
  }
  const bestTo = (t) => {
      t.sort((t, e) => t[0] - e[0]);
      const n = [];
      let o = 0,
        s = 0;
      for (let i = 1; i < e; i++) {
        for (; s < t.length && t[s][0] <= i;) ((o = Math.max(o, t[s][1])), s++);
        n[i] = o;
      }
      return n;
    },
    p0o = (t) => XPC.p0(o(t)),
    i = n ? p0o : (t) => Math.max(1.4, XPC.p0(t));
  for (let o = t ?? (n ? 0 : 1); o <= (t ?? 14); o++) {
    const l = [],
      r = o ? w : p0o,
      a = o ? w : i;
    for (const t of Object.values(s)) {
      const s = t.filter((t) => t._s <= o),
        i = s.filter((t) => !t.pad && !t.gild);
      if (!i.length) continue;
      const c = ((SP_OLD ||= [])[o] ||= new Map());
      SP_PASS = !0;
      try {
        for (const t of i) c.has(t) || c.set(t, ladderL(t, o));
      } finally {
        SP_PASS = !1;
      }
      const _ = bestTo(i.map((t) => [c.get(t), xpTierRate(Math.min(14, t._s0 ?? t._s), t._L)])),
        f = o || n ? 1 : STAR_K[0] || 1,
        p = bestTo(s.map((t) => [SP_POS[o].get(t) ?? 1e9, f * g(SP_POS[o].get(t) ?? 1)]));
      let S = 0,
        u = 0;
      for (let t = 1; t < e; t++)
        ((S += (XPT_OLD[t + 1] - XPT_OLD[t]) / (Math.max(_[t], 1) * r(t))),
          (u += (XP_TABLE[t + 1] - XP_TABLE[t]) / (Math.max(p[t], 1) * a(t))));
      l.push(u / S);
    }
    l.sort((t, e) => t - e);
    const c = l.length ? l[l.length >> 1] : 1;
    if (0 === t) return c;
    STAR_K[o] = c;
  }
}
((xpcBuild = ((t) =>
  function () {
    let e;
    SP_PASS = !0;
    try {
      e = t.apply(this, arguments);
    } finally {
      SP_PASS = !1;
    }
    try {
      XPT_OLD = XP_TABLE.slice();
      const t = XPC_BEST,
        g = (t) => xpTierRate(0, t),
        T = (t) => Math.pow(XPC.grow, Math.min(t, XPC_TOP));
      let e = 0;
      for (let t = 1; t < XPC_TOP; t++) e += T(t);
      const n = (60 * XPC.H[0]) / e,
        B0 = (e) => XPC_BEST0[Math.min(e, XPC_TOP - 1) - 1] || t[0][Math.min(e, XPC_TOP - 1)];
      let o = 0,
        s = 0;
      for (let t = 1; t < XPC_TOP; t++) ((o += B0(t) * XPC.p0(t) * T(t)), (s += g(t) * XPC.p0(t) * T(t)));
      STAR_K[0] = o / s;
      const p0 = (t) => Math.max(1.4, XPC.p0(Math.min(t, XPC_TOP))),
        perMin0 = (t) => (STAR_K[0] * g(Math.min(t, XPC_TOP - 1)) * p0(t)) / XPTR.P,
        gap = (t) =>
          t < XPC_TOP ? perMin0(t) * n * T(t) : (perMin0(XPC_TOP - 1) * n * T(XPC_TOP) * xpTierRate(0, t)) / xpTierRate(0, XPC_TOP - 1);
      ((XP_TABLE[0] = 0), (XP_TABLE[1] = 0));
      for (let t = 1; t < XP_RS.length - 1; t++) XP_TABLE[t + 1] = XP_TABLE[t] + Math.max(1, Math.round(gap(t)));
      XPC.perMin0 = perMin0;
      const i = spCalib(0);
      if (i > 0) {
        for (let t = 0; t < XP_TABLE.length; t++) XP_TABLE[t] = Math.round(XP_TABLE[t] / i);
        ((SP_Q0 = i), (XPC.perMin0 = (t) => perMin0(t) / i));
      }
      spCalib();
    } catch (t) {
      console.warn("spTable", t);
    }
    return e;
  })(xpcBuild)),
  (xpcBuildTD = ((t) =>
    function () {
      let e;
      SP_PASS = !0;
      try {
        e = t.apply(this, arguments);
      } finally {
        SP_PASS = !1;
      }
      try {
        ((XPT_OLD = XP_TABLE.slice()), spCalib());
      } catch (t) {
        console.warn("spTD", t);
      }
      return e;
    })(xpcBuildTD)),
  (applyStars = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        (spApply(), spGear());
      } catch (t) {
        console.warn("spApply", t);
      }
      return e;
    })(applyStars)),
  (gearBoot = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        let t = null;
        try {
          t = BOOT_RAW ? (JSON.parse(BOOT_RAW)?.xpcV ?? 0) : null;
        } catch (t) {}
        if (S && null !== t && 2 !== t && !SP_MIGRATED && XPT_OLD) {
          SP_MIGRATED = !0;
          for (const t in S.xp) CXP_T[t] || (S.xp[t] = Math.round(xpcConvert(S.xp[t], XPT_OLD, XP_TABLE)));
          try {
            for (const t of S.goals || []) "skill" === t?.t && null != t.x0 && (t.x0 = Math.round(xpcConvert(t.x0, XPT_OLD, XP_TABLE)));
          } catch (t) {}
          ((S.xpcV = 2), refreshLevels(), applyStars(), recalc());
        }
      } catch (t) {
        console.warn("spMigrate", t);
      }
      return e;
    })(gearBoot)),
  (newState = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      return ((e.xpcV = 2), e);
    })(newState)));
let SP_SMITH = null;
function spSmithPos() {
  if (SP_SMITH && SP_SMITH.n === SP_N) return SP_SMITH;
  const t = {};
  for (const e of STATION_ACTIONS.anvil || []) {
    if (!e || e.retired || spRoot(e) !== e) continue;
    const n = Object.keys(e.out || {})[0];
    n && ITEMS[n]?.slot && (t[n] ||= []).push(e);
  }
  return ((SP_SMITH = { n: SP_N, by: t, met: {} }), SP_SMITH);
}
function spGear() {
  if (!spOn()) return;
  const t = spSmithPos(),
    e = metalLadder(),
    posOf = (e, n) => {
      const o = t.by[e];
      if (!o) return null;
      let s = null;
      for (const t of o) {
        const e = SP_POS[Math.min(14, n)]?.get(t);
        null != e && (null == s || e < s) && (s = e);
      }
      return s;
    };
  for (const n of Object.keys(e.gear)) {
    const o = e.gear[n],
      s = [];
    for (const e in t.by)
      if (metalOfId(e) === n) {
        const t = posOf(e, o);
        null != t && s.push(t);
      }
    s.length && (s.sort((t, e) => t - e), (t.met[n] = s[s.length >> 1]), (e.lvl[n] = t.met[n]));
  }
  for (const e of Object.values(ITEMS)) {
    if (!e?.req || "object" != typeof e.req || e.id.includes("__")) continue;
    if (e.gildOf) {
      const t = itemStar(e),
        n = posOf(e.id, t);
      if (
        (null != n &&
          (e._req = Object.fromEntries(
            Object.keys(e.req)
              .filter((t) => SKILLS[t])
              .map((t) => [t, n]),
          )),
        null != n)
      )
        for (const o of Object.keys(e.req)) {
          if ("number" != typeof e.req[o] || !SKILLS[o]) continue;
          const s = rankOf(o);
          e.req[o] = s < t ? LOCK : s > t ? 1 : n;
        }
      continue;
    }
    const n = (e.mtOf && ITEMS[e.mtOf]) || e;
    if (!metalFam(n)) continue;
    const o = metalOfId(n.id),
      s = itemStar(e),
      i = posOf(n.id, s) ?? t.met[o];
    if (null != i)
      for (const t of Object.keys(e.req)) {
        if ("number" != typeof e.req[t] || !SKILLS[t]) continue;
        const n = rankOf(t);
        e.req[t] = n < s ? LOCK : n > s ? 1 : i;
      }
  }
}
((metalLadder = ((t) =>
  function () {
    const e = t.apply(this, arguments);
    try {
      if (((e.gear.gold = 0), SP_POS)) {
        const t = spCap();
        for (const n of QT_ORDER) {
          if ("voidforged" === n || "dragon" === n) continue;
          const o = ACTIONS["s_" + n];
          o && !o.retired && "number" == typeof o._s && o._L <= t && (e.gear[n] = o._s);
        }
        (null != e.gear.dusksteel &&
          null != e.gear.primal &&
          (e.gear.dragon = Math.max(e.gear.dusksteel + 1, Math.min(e.gear.dragon, e.gear.primal - 1))),
          (e.gear.voidforged = e.gear.void));
      }
      if ((null != SP_SMITH?.met?.void && (SP_SMITH.met.voidforged = SP_SMITH.met.void), SP_SMITH))
        for (const t in SP_SMITH.met) e.lvl[t] = SP_SMITH.met[t];
    } catch (t) {}
    return e;
  })(metalLadder)),
  item("alchemical_stone", "Alchemical Stone", 300, {
    cat: "gem",
    kind: "gem",
    tint: "#8a3fd1",
    desc: "A purple stone that hums. Worth extra Essence in the Transmutation circle.",
  }),
  A7({
    id: "m_alch_stone",
    st: "mine",
    name: "Alchemical Stone",
    xp: 10,
    hp: 16,
    out: { alchemical_stone: 1 },
    icon: "alchemical_stone",
    lvl: 99,
    _E: 99,
    _L: 99,
    _s: 1,
  }),
  (econRevalue = ((t) =>
    function () {
      const e = t.apply(this, arguments);
      try {
        const t = ITEMS.alchemical_stone,
          e = ITEMS.gold_ore;
        t && (t.value = Math.max(Math.round(1.6 * (t.value || 0)), Math.round(2 * (e?.value || 50))));
      } catch (t) {}
      return e;
    })(econRevalue)),
  (realReq = ((t) =>
    function (e, n) {
      if ("act" === e?.kind && spOn()) {
        const t = (SKILL_STATIONS[n] || [])
          .flatMap((t) => STATION_ACTIONS[t] || [])
          .find((t) => t.name === e.name && (!t.out || Object.keys(t.out)[0] === e.id));
        if (t) {
          const e = Math.max(rankOf(n), t._s || 0),
            o = spPos(t, e);
          if (null != o) return { lvl: o, star: e };
        }
      }
      return t.apply(this, arguments);
    })(realReq)),
  (VIEWS.skill = ((t) =>
    function () {
      let e = t();
      if (!spOn()) return e;
      try {
        for (const t of SKILL_STATIONS[UI.skill] || [])
          for (const n of STATION_ACTIONS[t] || []) {
            if (!n._lock || null == n._s) continue;
            const t = spPos(n, n._s);
            null != t &&
              t !== n._L &&
              (e = e.replace(`🔒 Lv ${n._L} · <b class="tease">★${n._s}</b>`, `🔒 Lv ${t} · <b class="tease">★${n._s}</b>`));
          }
      } catch (t) {}
      return e;
    })(VIEWS.skill)));
const GILD_PIECES = ["dagger", "hatchet", "scimitar", "pickaxe", "full_helm", "harpoon", "kiteshield", "platelegs", "platebody"],
  GILD_METALS = [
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
  ],
  GILD = {};
{
  const t = ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "mult"],
    e = GILD_METALS.slice().sort((t, e) => (METAL_TIER[t] ?? 99) - (METAL_TIER[e] ?? 99));
  for (const n of GILD_METALS) {
    const o = e[e.indexOf(n) + 1];
    for (const e of GILD_PIECES) {
      const s = ITEMS[`${n}_${e}`];
      if (!s?.slot) continue;
      const i = "dragon" === n ? ACTIONS[`a_dusksteel_${e}`] : ACTIONS[`a_${n}_${e}`];
      if (!i?.inp) continue;
      const l = "dragon" === n ? i.inp.dusksteel_bar || 20 : i.inp[`${n}_bar`] || 0;
      if (!l) continue;
      const r = `gild_${n}_${e}`,
        a = o && ITEMS[`${o}_${e}`],
        c = { ...s };
      for (const t of ["_star", "_req", "twOf", "mtOf", "eqTier", "eqMetal", "eqSet", "rare", "cosmetic"]) delete c[t];
      for (const e of t)
        "number" == typeof s[e] &&
          (c[e] = a && "number" == typeof a[e] ? Math.round(((s[e] + a[e]) / 2) * 10) / 10 : Math.round(1.15 * s[e] * 10) / 10);
      (Object.assign(c, {
        id: r,
        name: /^Gold\b/.test(s.name) ? `Polished ${s.name}` : `Golden ${s.name}`,
        tint: "#e8c040",
        gildOf: s.id,
        gildM: n,
        req: s.req ? { ...s.req } : void 0,
      }),
        (ITEMS[r] = c));
      const _ = { [s.id]: 1, gold_bar: l };
      (A7({
        id: "a_" + r,
        st: "anvil",
        name: c.name,
        xp: 10,
        hp: 2 * i.hp,
        inp: _,
        out: { [r]: 1 },
        icon: r,
        lvl: LOCK,
        _E: i._L,
        _L: i._L,
        _lock: !0,
        retired: !0,
        gild: n,
        gildSrc: i.id,
      }),
        (GILD[n] ||= []).push("a_" + r));
    }
  }
}
function spGilded() {
  const t = spCap(),
    e = {};
  for (const n of QT_ORDER) {
    if ("voidforged" === n) continue;
    const o = ACTIONS["s_" + n];
    o && !o.retired && "number" == typeof o._s && o._L <= t && (e[n] = o._s);
  }
  try {
    const t = metalLadder();
    null != t?.gear?.dragon && null != e.dusksteel && (e.dragon = Math.max(e.dusksteel + 1, Math.min(t.gear.dragon, (e.primal ?? 99) - 1)));
  } catch (t) {}
  for (const t of Object.values(GILD))
    for (const e of t) {
      const t = ACTIONS[e];
      ((t.retired = !0), (t._lock = !0), (t.lvl = LOCK));
    }
  const n = new Set(Object.values(e));
  for (let o = 1; o <= 10; o++) {
    if (n.has(o)) continue;
    const s = Object.entries(e)
      .filter(([t, e]) => e < o)
      .sort((t, e) => t[1] - e[1] || (METAL_TIER[t[0]] ?? 0) - (METAL_TIER[e[0]] ?? 0))
      .pop();
    if (s && GILD[s[0]]) {
      for (const e of GILD[s[0]]) {
        const n = ACTIONS[e],
          s = ACTIONS[n.gildSrc];
        ((n.retired = !1), (n._s = o), (n._L = Math.min(t, s?._L ?? n._L)), (n._E = n._L), (n.hp = Math.max(1, 2 * (s?.hp || n.hp / 2))));
        const i = ITEMS[Object.keys(n.out)[0]];
        !i ||
          (i.value > 0 && i._gv) ||
          ((i.value = Math.round(1.6 * (ITEMS[i.gildOf]?.value || 0) + (ITEMS.gold_bar?.value || 0) * (n.inp.gold_bar || 0))), (i._gv = 1));
      }
      (n.add(o), (e["gild_" + s[0]] = o));
    }
  }
}
((itemStar = ((t) =>
  function (e) {
    if (e?.gildOf) {
      const t = ACTIONS["a_" + e.id];
      return t && !t.retired ? t._s : 99;
    }
    return t.apply(this, arguments);
  })(itemStar)),
  (itemTier = ((t) =>
    function (e) {
      if (e?.gildOf) {
        const t = ITEMS[e.gildOf],
          n = GILD_METALS[GILD_METALS.indexOf(e.gildM) + 1],
          o = itemTier(t),
          s = n && ITEMS[`${n}_${e.id.split("_").slice(2).join("_")}`];
        return s ? (o + itemTier(s)) / 2 : o + 0.5;
      }
      return t.apply(this, arguments);
    })(itemTier)),
  "function" == typeof fillBuild &&
    (fillBuild = function () {
      fillClear();
    }),
  console.log("v11.35 spread on"));
//# sourceURL=ext142zzm.js
