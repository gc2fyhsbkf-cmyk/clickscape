MON_TIER.splice(
  0,
  MON_TIER.length,
  [1, 1],
  [9, 1.9],
  [10, 2],
  [24, 2.9],
  [25, 3],
  [44, 3.4],
  [45, 3.5],
  [54, 3.9],
  [55, 4],
  [64, 4.9],
  [65, 5],
  [74, 5.9],
  [75, 6],
  [84, 6.9],
  [85, 7],
  [99, 7.9],
  [100, 8],
  [114, 8.9],
  [115, 9],
  [150, 9.5],
  [200, 10],
  [300, 10.5],
  [600, 11],
  [1500, 12],
  [3100, 13],
  [8e3, 14],
);
const MTX_METALS = [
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
  ].filter((m) => ITEMS[`${m}_platebody`]),
  MT_POW = Object.fromEntries(MTX_METALS.map((m) => [m, itemTier(ITEMS[`${m}_platebody`])])),
  mtName = (m) => ITEMS[`${m}_platebody`].name.replace(/ Platebody$/, ""),
  metalAt = (p) => {
    let best = MTX_METALS[0];
    for (const m of MTX_METALS) MT_POW[m] <= p + 0.1 && (best = m);
    return best;
  },
  mtLean = (m) => {
    const a = m.b0?.atk ?? m.atk,
      d = m.b0?.def ?? m.def;
    return a > 0 && d > 0 ? Math.max(-0.75, Math.min(0.75, 0.35 * Math.log2(d / a))) : 0;
  },
  mTierD = (m) => Math.max(1, mTier(m) + mtLean(m)),
  mTierA = (m) => Math.max(1, mTier(m) - mtLean(m)),
  MT_STEP = 1.4,
  mtDealt = (m) => Math.max(0.08, Math.min(2.5, Math.pow(1.4, weaponTier() - mTierD(m))));
((tierTaken = function (m) {
  return Math.max(0.35, Math.min(6, Math.pow(1.4, mTierA(m) - armourTier())));
}),
  (maxHit = ((o) =>
    function (t, r = curMon()) {
      const n = o.apply(this, arguments);
      if (!r) return n;
      const old = tierDealt(r);
      return old > 0 ? Math.max(1, Math.floor((n * mtDealt(r)) / old)) : n;
    })(maxHit)));
const mtTxt = (m) => `🛡️ <b>${mtName(metalAt(mTierD(m)))}</b> defence · ⚔️ <b>${mtName(metalAt(mTierA(m)))}</b> attack`;
((tierChip = function (m) {
  const e = mtDealt(m),
    o = tierTaken(m);
  return `<span class="cb-chip tier-chip ${e >= 1 && o <= 1 ? "cb-green" : e < 0.5 || o > 2 ? "cb-red" : "y"}" title="Match your weapon to its defence metal and your armour to its attack metal. Each metal below: ×0.71 damage dealt, ×1.4 taken.">${mtTxt(m)} · you deal ×${fmtD(e)} · take ×${fmtD(o)}</span>`;
}),
  (openMonsterInfo = ((o) =>
    function (id) {
      o.apply(this, arguments);
      const m = MONSTER_BY_ID[id],
        box = $("#modal .mon-info");
      m &&
        box &&
        !box.querySelector(".mt-line") &&
        box.insertAdjacentHTML(
          "afterbegin",
          `<p class="small mt-line">${mtTxt(m)}<br><span class="muted">Your weapon ${mtName(metalAt(weaponTier()))} · armour ${mtName(metalAt(armourTier()))}: you deal ×${fmtD(mtDealt(m))}, take ×${fmtD(tierTaken(m))}</span></p>`,
        );
    })(openMonsterInfo)));
let MT_UNL = null,
  MT_UNL_T = 0;
function mtUnlocked() {
  if (MT_UNL && Date.now() - MT_UNL_T < 5e3) return MT_UNL;
  const ok = new Set(["bronze"]);
  for (const a of Object.values(ACTIONS))
    if (a && !a.retired && a.lvl < 9999)
      for (const k of Object.keys(a.out || {})) for (const m of MTX_METALS) (k !== `${m}_bar` && k !== `${m}_platebody`) || ok.add(m);
  ok.has("dusksteel") && ok.add("dragon");
  let top = "bronze";
  for (const m of MTX_METALS) ok.has(m) && (top = m);
  return ((MT_UNL = top), (MT_UNL_T = Date.now()), top);
}
const MT_REST = {};
for (const id in ITEMS)
  for (const m of MTX_METALS)
    if (id.startsWith(m + "_")) {
      const r = id.slice(m.length + 1);
      (MT_REST[r] ||= new Set()).add(m);
    }
function mtSwap(id, target) {
  const m = MTX_METALS.filter((x) => id.startsWith(x + "_")).sort((a, b) => b.length - a.length)[0];
  if (!m) return id;
  const rest = id.slice(m.length + 1),
    has = MT_REST[rest];
  if (!has || has.size < 3) return id;
  let out = null;
  for (const x of MTX_METALS) {
    if (MT_POW[x] > MT_POW[target] + 0.01) break;
    has.has(x) && ITEMS[`${x}_${rest}`] && (out = `${x}_${rest}`);
  }
  return out || id;
}
function mtRemap(force) {
  const cap = mtUnlocked();
  for (const t of MONSTERS) {
    if (!t?.d0 || (S?.combat?.fighting && t === curMon())) continue;
    let base,
      tgt = metalAt(mTierD(t));
    if ((MT_POW[tgt] > MT_POW[cap] && (tgt = cap), force || t._mtKey !== tgt || t.drops !== t._mtDrops)) {
      try {
        base = t.tierV > 0 ? tierDrops(t, t.tierV) : t.d0.map((x) => [...x]);
      } catch (e) {
        base = t.d0.map((x) => [...x]);
      }
      if (!(t.boss || ("function" == typeof NO_TOUCH && NO_TOUCH(t)))) {
        const seen = {};
        base = base.reduce((acc, d) => {
          const id = String(d[0]).startsWith("pet:") ? d[0] : mtSwap(d[0], tgt);
          if (seen[id]) return ((seen[id][1] = Math.min(1, seen[id][1] + d[1])), acc);
          const n = [id, ...d.slice(1)];
          return ((seen[id] = n), acc.push(n), acc);
        }, []);
      }
      ((t.drops = base), (t._mtKey = tgt), (t._mtDrops = base));
    }
  }
}
((applyBossScale = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      mtRemap();
    } catch (e) {}
    return r;
  })(applyBossScale)),
  (recalc = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        mtRemap();
      } catch (e) {}
      return r;
    })(recalc)));
try {
  mtRemap(!0);
} catch (e) {}
//# sourceURL=montier.js
