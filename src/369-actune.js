const AT_METALS = ["bronze", "iron", "gold", "steel", "bluesteel", "ancientmetal", "volcanic", "dusksteel", "dragon", "primal"],
  AT_K = (r) => 1 + 0.5 * r,
  AT_BOOST = 0.12,
  AT_CAP = 0.95;
let AT_LMIN = null;
function atLmin(r) {
  if (!AT_LMIN) {
    AT_LMIN = {};
    const CS = ["weapon", "body", "head", "legs", "shield", "hands", "feet"],
      MR = new RegExp(`(^|_)(${AT_METALS.join("|")})(_|$)`);
    for (const id in ITEMS) {
      const it = ITEMS[id];
      if (!it?.slot || !CS.includes(it.slot) || !it._req || it.cosmetic || !MR.test(id) || "tool" === it.cat) continue;
      let s;
      try {
        s = itemStar(it);
      } catch (e) {
        continue;
      }
      for (const [k, v] of Object.entries(it._req)) {
        if ("number" != typeof v || !SKILLS[k] || v >= 9999) continue;
        const l = lvlOfE(k, v);
        l > 1 && l <= 99 && (AT_LMIN[s] = Math.min(AT_LMIN[s] ?? 99, l));
      }
    }
    for (let r = 1; r <= 20; r++) (null == AT_LMIN[r] || AT_LMIN[r] < 60) && (AT_LMIN[r] = 90);
  }
  return AT_LMIN[r] ?? 99;
}
const atLevel = (s, l, r) => {
  const p = Math.min(0.999, (99 * s + l) / (99 * r)),
    Lm = atLmin(r);
  return Math.max(1, Math.min(Lm - 1, Math.round(Lm * Math.pow(p, AT_K(r)))));
};
((applyStars = ((o) =>
  function () {
    const res = o.apply(this, arguments);
    try {
      for (const id in ITEMS) {
        const it = ITEMS[id];
        if (!it?.slot || !it._req || !it.req || "object" != typeof it.req) continue;
        let s;
        try {
          s = itemStar(it);
        } catch (e) {
          continue;
        }
        for (const [k, v] of Object.entries(it._req)) {
          if ("number" != typeof v || !SKILLS[k] || v >= 9999) continue;
          const r = rankOf(k);
          r > s && (it.req[k] = atLevel(s, lvlOfE(k, v), r));
        }
      }
    } catch (e) {}
    return res;
  })(applyStars)),
  (gearMode = ((o) =>
    function (t) {
      const m = o.apply(this, arguments);
      if ("p75" === m)
        try {
          if (reqOk(t.req)) return "full";
        } catch (e) {}
      return m;
    })(gearMode)));
const atPow = (it) => ["atk", "str", "def", "ratk", "rstr", "matk", "mdmg", "prayer"].reduce((s, k) => s + Math.abs(it?.[k] || 0), 0);
function atNext(id) {
  for (let i = 0; i < AT_METALS.length - 1; i++) {
    const m = AT_METALS[i],
      re = new RegExp(`(^|_)${m}(_|$)`);
    if (re.test(id)) {
      for (let j = i + 1; j < AT_METALS.length; j++) {
        const nid = id.replace(re, `$1${AT_METALS[j]}$2`);
        if (ITEMS[nid]) return ITEMS[nid];
      }
      return null;
    }
  }
  return null;
}
function atBoost(it) {
  if (!it?._req) return 1;
  let s;
  try {
    s = itemStar(it);
  } catch (e) {
    return 1;
  }
  const rs = Object.keys(it._req)
    .filter((k) => SKILLS[k])
    .map((k) => rankOf(k));
  if (!rs.length) return 1;
  const r = Math.min(...rs);
  if (!(r > s)) return 1;
  let b = 1 + 0.12 * (r - s);
  const n = atNext(it.id),
    p = atPow(it);
  return (n && p > 0 && (b = Math.min(b, Math.max(1, (0.95 * atPow(n)) / p))), b);
}
recalc = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      if (M.gear && S.equip)
        for (const sl of GEAR_SLOTS) {
          const it = ITEMS[S.equip[sl]];
          if (!it || it.mult) continue;
          const b = atBoost(it);
          if (b > 1) for (const k in M.gear) it[k] && (M.gear[k] += it[k] * (b - 1));
        }
    } catch (e) {}
    return r;
  })(recalc);
const AT_MT = [
  [1, 1],
  [38, 1.4],
  [39, 2],
  [60, 2.4],
  [61, 3],
  [99, 3.3],
  [125, 3.5],
  [140, 4],
  [155, 5],
  [165, 6],
  [178, 7],
  [187, 8],
  [195, 9],
  [230, 10],
  [300, 10.5],
  [600, 11],
  [1500, 12],
  [3100, 13],
  [8e3, 14],
];
function atMonTier() {
  try {
    if (MON_TIER.length !== AT_MT.length || MON_TIER.some((x, i) => x[0] !== AT_MT[i][0] || x[1] !== AT_MT[i][1])) {
      MON_TIER.splice(0, MON_TIER.length, ...AT_MT.map((x) => x.slice()));
      for (const m of MONSTERS || []) m && (delete m._mt, delete m._mtier);
    }
  } catch (e) {}
}
(atMonTier(), setTimeout(atMonTier, 500), setTimeout(atMonTier, 3e3));
try {
  applyStars();
} catch (e) {}
//# sourceURL=actune.js
