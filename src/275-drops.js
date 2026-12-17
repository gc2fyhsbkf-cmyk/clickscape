const DT_SEED = (s) => {
    let h = 2166136261;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
  },
  dtShuffle = (a, r) => {
    for (let i = (a = [...a]).length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  DT_N = MTX_METALS.length,
  dtIdx = (m) => MTX_METALS.indexOf(m),
  dtStyle = (it) =>
    it.ratk > 0 || it.rstr > 0 || "ranged" === it.offhand || /bow|_r_|armguard|dhide|coif|chaps/.test(it.id)
      ? "ranged"
      : it.matk > 0 || it.mdmg > 0 || "magic" === it.offhand || /staff|_m_|tome|mystic|wand|robe/.test(it.id)
        ? "magic"
        : "melee",
  dtRest = (id) => {
    for (const m of MTX_METALS) {
      if (id.startsWith(m + "_")) return id.slice(m.length + 1);
      if (id.startsWith(`rm_${m}_`)) return "rm_" + id.slice(m.length + 4);
    }
    const g = id.match(/^(gt|mt)_([a-z]+)_\d+$/);
    return g ? `${g[1]}_${g[2]}` : null;
  },
  DT_CAT = {};
for (const it of Object.values(ITEMS)) {
  if (
    !it?.slot ||
    it.retired ||
    it.hidden ||
    it.cosmetic ||
    it.outfit ||
    it.untradeable ||
    "cape" === it.slot ||
    !["gear", "tool"].includes(it.cat)
  )
    continue;
  if (/_(t|g|d|h)$/.test(it.id) || /^gild_|^gstaff_|dfward|dbward|defender/.test(it.id)) continue;
  try {
    if (isSig(it.id) || DROP_ONLY.has(it.id)) continue;
  } catch (e) {}
  const P = itemTier(it),
    m = MTX_METALS.find((x) => Math.abs(MT_POW[x] - P) < 0.01);
  m &&
    (DT_CAT[m] ||= []).push({
      id: it.id,
      slot: it.slot,
      tool: "tool" === it.cat,
      style: "tool" === it.cat ? "tool" : dtStyle(it),
      rest: dtRest(it.id),
      weapon: "weapon" === it.slot,
    });
}
function dtResolve(role, m) {
  const L = DT_CAT[m] || [];
  return (role.rest && L.find((x) => x.rest === role.rest)) || L.find((x) => x.slot === role.slot && x.style === role.style) || null;
}
const dtLad = (ids) => ids.filter((id) => ITEMS[id] && !ITEMS[id].retired),
  byVal = (f) =>
    Object.values(ITEMS)
      .filter((i) => !i.retired && !i.hidden && f(i))
      .sort((a, b) => (a.value || 0) - (b.value || 0))
      .map((i) => i.id),
  DT_LAD = {
    log: dtLad(LADDER_ORDER.log || []),
    fish: dtLad(LADDER_ORDER.fish || []),
    herb: dtLad(LADDER_ORDER.herb || []),
    seed: dtLad(LADDER_ORDER.seed || []),
    scroll: dtLad(LADDER_ORDER.scroll || []),
    gem: byVal((i) => "gem" === i.cat && !/^cut_/.test(i.id) && "alchemical_stone" !== i.id),
    hide: byVal((i) => "hide" === i.kind && /hide|pelt|fur/.test(i.id) && !/leather/.test(i.id)),
    volcanic: byVal((i) => /_glyphstone$/.test(i.id)),
  };
let DT_MEMO = null;
const outOf0 = (inp) => {
    const a = Object.values(ACTIONS).find(
      (a) => a && !a.retired && a.inp?.[inp] && 1 === Object.keys(a.inp).length && 1 === Object.keys(a.out || {}).length,
    );
    return a ? Object.keys(a.out)[0] : null;
  },
  outOf = (inp) => {
    if (!DT_MEMO) return outOf0(inp);
    const k = "o|" + inp;
    return k in DT_MEMO ? DT_MEMO[k] : (DT_MEMO[k] = outOf0(inp));
  },
  dtPick = (lad, i, off = 0) => {
    const L = DT_LAD[lad];
    return L?.length ? L[Math.max(0, Math.min(L.length - 1, Math.round((i / (DT_N - 1)) * (L.length - 1)) + off))] : null;
  };
function dtMat(kind, m, off) {
  if (DT_MEMO) {
    const k = kind + "|" + m + "|" + off;
    return k in DT_MEMO ? DT_MEMO[k] : (DT_MEMO[k] = dtMat0(kind, m, off));
  }
  return dtMat0(kind, m, off);
}
function dtMat0(kind, m, off) {
  const i = Math.max(0, dtIdx(m) + off),
    mm = MTX_METALS[Math.min(DT_N - 1, i)];
  switch (kind) {
    case "bar":
      for (let k = i; k >= 0; k--) if (ITEMS[`${MTX_METALS[k]}_bar`]) return `${MTX_METALS[k]}_bar`;
      return null;
    case "ore":
      for (let k = i; k >= 0; k--) {
        const a = Object.values(ACTIONS).find((a) => a?.out?.[`${MTX_METALS[k]}_bar`] && a.inp);
        if (a) return Object.keys(a.inp).filter((x) => /ore/.test(x))[0] || null;
      }
      return null;
    case "plank": {
      const l = dtPick("log", i),
        p = l && outOf(l);
      return p && /plank/.test(p) ? p : null;
    }
    case "cooked": {
      const f = dtPick("fish", i),
        c = f && outOf(f);
      return c && ITEMS[c]?.heal ? c : null;
    }
    case "arrow":
      for (let k = i; k >= 0; k--) if (ITEMS[`${MTX_METALS[k]}_arrow`]) return `${MTX_METALS[k]}_arrow`;
      return null;
    case "limbs":
      return ITEMS[`rm_${mm}_limbs`] ? `rm_${mm}_limbs` : null;
    default:
      return dtPick(kind, i);
  }
}
const DT_THEME = {
    beast: ["hide", "fish", "cooked", "seed", "herb"],
    humanoid: ["cooked", "bar", "plank", "log", "seed", "herb", "ore"],
    undead: ["volcanic", "scroll", "herb", "gem", "ore"],
    demon: ["ore", "bar", "gem", "volcanic", "herb"],
    dragon: ["hide", "gem", "bar", "ore"],
    elemental: ["volcanic", "scroll", "gem", "ore"],
    construct: ["ore", "bar", "gem", "plank", "log"],
  },
  dtGeneric = (id) => {
    const it = ITEMS[id];
    if (!it || String(id).startsWith("pet:")) return !1;
    try {
      if (isSig(id) || DROP_ONLY.has(id)) return !1;
    } catch (e) {}
    if (/^(clue|casket|solver)_/.test(id)) return !0;
    if ("drop" === it.cat && "bone" === it.kind) return !1;
    if (dtRest(id)) return !0;
    const f = famOf(id)?.fam;
    return (
      !!["log", "ore", "fish", "herb", "seed", "scroll", "metal"].includes(f) ||
      ["bar", "ore", "log", "gem"].includes(it.cat) ||
      /plank|_rune$|_arrow$|arrowtips|limbs/.test(id) ||
      ("hide" === it.kind && "food" !== it.cat)
    );
  },
  dtSkip = (t) => ("function" == typeof NO_TOUCH && NO_TOUCH(t)) || t.tierOf || !t.d0,
  dtBaseMetal = (t) => metalAt(Math.max(1, lerpLog(MON_TIER, t.lvl || 1) + mtLean(t)));
function dtPlan() {
  const band = {};
  for (const t of MONSTERS) dtSkip(t) || (band[dtBaseMetal(t)] ||= []).push(t);
  for (const [m, mons0] of Object.entries(band)) {
    const r = DT_SEED("band:" + m),
      mons = dtShuffle(mons0, r),
      L = DT_CAT[m] || [];
    for (const t of mons) t._dp = { gear: [], wStyle: null, mats: [] };
    const weapons = dtShuffle(
        L.filter((x) => x.weapon),
        r,
      ),
      rest = dtShuffle(
        L.filter((x) => !x.weapon),
        r,
      ),
      cap = Math.max(3, Math.min(14, Math.ceil(L.length / mons.length) + 1));
    for (const w of weapons) {
      const st = monStyle,
        pick =
          mons.filter((t) => !t._dp.wStyle).sort((a, b) => (st(b) === w.style) - (st(a) === w.style))[0] ||
          mons.filter((t) => t._dp.wStyle === w.style && t._dp.gear.length < cap).sort((a, b) => a._dp.gear.length - b._dp.gear.length)[0];
      pick && (pick._dp.gear.push(w), (pick._dp.wStyle = w.style));
    }
    for (const x of rest) {
      const pool = mons.filter((t) => t._dp.gear.length < cap);
      if (!pool.length) break;
      const fit = r() < 0.6 ? pool.filter((t) => x.tool || t._dp.wStyle === x.style || (!t._dp.wStyle && monStyle(t) === x.style)) : [];
      (fit.length ? fit : pool).sort((a, b) => a._dp.gear.length - b._dp.gear.length)[0]._dp.gear.push(x);
    }
    for (const t of mons) {
      const opts = dtShuffle(
        L.filter((x) => !(t._dp.gear.includes(x) || (x.weapon && t._dp.wStyle && t._dp.wStyle !== x.style))),
        DT_SEED("fill:" + t.id),
      );
      for (; t._dp.gear.length < 3 && opts.length;) {
        const x = opts.shift();
        (t._dp.gear.push(x), x.weapon && (t._dp.wStyle = x.style));
      }
    }
    band[m]._left = L.filter((x) => !mons.some((t) => t._dp.gear.includes(x)));
    for (const t of mons) {
      const rr = DT_SEED("mats:" + t.id),
        ty = mtypeOf(t),
        th = DT_THEME[ty] || DT_THEME.humanoid,
        sty = monStyle(t),
        kinds = dtShuffle(th, rr).slice(0, 3 + Math.floor(2 * rr()));
      ("ranged" === sty && kinds.push(rr() < 0.5 ? "arrow" : "limbs"),
        "magic" === sty && kinds.push(rr() < 0.5 ? "volcanic" : "scroll"),
        (t._dp.mats = [...new Set(kinds)].map((k) => ({ k: k, off: rr() < 0.3 ? -1 : 0 }))));
    }
  }
  for (const [m, mons] of Object.entries(band))
    for (const x of mons._left || []) {
      let done = !1;
      for (const d of [1, -1, 2, -2]) {
        const nb = band[MTX_METALS[dtIdx(m) + d]];
        if (!nb) continue;
        const t = nb
          .filter((t) => t._dp.gear.length < 10 && !(x.weapon && t._dp.wStyle && t._dp.wStyle !== x.style))
          .sort((a, b) => a._dp.gear.length - b._dp.gear.length)[0];
        if (t) {
          (t._dp.gear.push({ ...x, off: -d }), x.weapon && !t._dp.wStyle && (t._dp.wStyle = x.style), (done = !0));
          break;
        }
      }
    }
}
function dtBuild(t, m, mm = m) {
  (ITEMS[`${m}_platebody`], ITEMS[`${mm}_platebody`]);
  const out = [],
    seen = new Set(),
    put = (id, p, q0, q1) => {
      id && ITEMS[id] && !seen.has(id) && (seen.add(id), out.push([id, p, q0, q1]));
    },
    GR = { weapon: 128, body: 96, legs: 96, shield: 80, head: 64, hands: 64, feet: 64, ring: 128, neck: 128 };
  for (const g of t._dp?.gear || []) {
    const x = dtResolve(g, MTX_METALS[Math.max(0, Math.min(DT_N - 1, dtIdx(m) + (g.off || 0)))]);
    x && put(x.id, 1 / (x.tool ? 64 : GR[x.slot] || 64) / ((g.off || 0) > 0 ? 2 : 1), 1, 1);
  }
  const RAW = {
    ore: [2, 5],
    log: [2, 5],
    fish: [2, 4],
    herb: [1, 3],
    seed: [1, 3],
    hide: [1, 3],
    gem: [1, 1],
    bar: [1, 3],
    plank: [1, 3],
    cooked: [1, 3],
    limbs: [1, 2],
    arrow: [10, 30],
    volcanic: [10, 30],
    scroll: [2, 6],
  };
  for (const { k: k, off: off } of t._dp?.mats || []) {
    const id = dtMat(k, mm, off);
    if (!id) continue;
    const [a, b] = RAW[k] || [1, 2],
      lo = off < 0;
    put(id, lo ? 1 / 6 : 1 / 8, lo ? Math.ceil(1.5 * a) : a, lo ? Math.ceil(1.5 * b) : b);
  }
  try {
    const pt = OIL_PART[mtypeOf(t)]?.[0];
    pt && (t.tierV || 0) > 0 && put(pt, t.boss ? 1 / 3 : 0.1, 1, Math.max(1, t.tierV));
  } catch (e) {}
  const tier = (() => {
    try {
      return solverFor(t);
    } catch (e) {
      return "easy";
    }
  })();
  return (
    ITEMS["clue_" + tier] && put("clue_" + tier, t.boss ? 1 / 40 : 0.01, 1, 1),
    ITEMS["solver_" + tier] && put("solver_" + tier, t.boss ? 1 / 150 : 1 / 400, 1, 1),
    out
  );
}
function dtKept(t) {
  let base;
  try {
    base = t.tierV > 0 ? tierDrops(t, t.tierV) : t.d0.map((x) => [...x]);
  } catch (e) {
    base = t.d0.map((x) => [...x]);
  }
  return base.filter((d) => !dtGeneric(d[0]));
}
(dtPlan(),
  (mtRemap = function (force) {
    const top = mtUnlocked(),
      cap = MTX_METALS[Math.min(DT_N - 1, dtIdx(top) + 1)];
    for (const t of MONSTERS) {
      if (!t?.d0 || (S?.combat?.fighting && t === curMon())) continue;
      const own = metalAt(mTierD(t));
      let D,
        m = own;
      if ((dtIdx(m) > dtIdx(cap) && (m = cap), force || t._mtKey !== m + own || t.drops !== t._mtDrops)) {
        if (t._dp) D = [...dtKept(t), ...dtBuild(t, m, own)];
        else
          try {
            D = t.tierV > 0 ? tierDrops(t, t.tierV) : t.d0.map((x) => [...x]);
          } catch (e) {
            D = t.d0.map((x) => [...x]);
          }
        ((t.drops = D), (t._mtKey = m + own), (t._mtDrops = D));
      }
    }
  }),
  (mtRemap = ((o) =>
    function () {
      const was = DT_MEMO;
      was || (DT_MEMO = {});
      try {
        return o.apply(this, arguments);
      } finally {
        was || (DT_MEMO = null);
      }
    })(mtRemap)));
try {
  mtRemap(!0);
} catch (e) {
  console.warn("dt", e);
}
//# sourceURL=drops.js
