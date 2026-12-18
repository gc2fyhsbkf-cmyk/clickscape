const PACE_CB_SAFE = (sk) => {
  try {
    return PACE_CB.has(sk);
  } catch (e) {
    return !1;
  }
};
function sxApply() {
  const NS = Object.keys(STATIONS).filter(
      (st) => !["thieving", "farming"].includes(STATIONS[st]?.skill) && !PACE_CB_SAFE(STATIONS[st]?.skill),
    ),
    isBW = (a) => /^(bind_|work_)/.test(a?.id || ""),
    sOf = (a) => Math.max(a._s0 || 0, a._s || 0),
    lOf = (a) => (null != a._L && a._L < 9999 ? a._L : a.lvl),
    ref = {},
    // v14.67: the reference pool per station is built once per run (was a scan of every recipe for every star recipe:
    // ~0.5 s each run). Same order as before, so the results are identical.
    POOL = {},
    poolOf = (st) => {
      if (POOL[st]) return POOL[st];
      for (const b of Object.values(ACTIONS))
        b && !b.retired && !isBW(b) && 0 === sOf(b) && b.xp > 0 && b.hp > 0 && !/^jw_/.test(b.id) && (POOL[b.st] ||= []).push(b);
      for (const s of Object.keys(STATIONS)) POOL[s] ||= [];
      return POOL[st] || [];
    },
    refOf = (st, L) => {
      const k = st + "|" + L;
      if (ref[k]) return ref[k];
      let pool = poolOf(st).slice(),
        near = pool.filter((b) => Math.abs(lOf(b) - L) <= 6);
      near.length < 3 && (near = pool.sort((x, y) => Math.abs(lOf(x) - L) - Math.abs(lOf(y) - L)).slice(0, 5));
      const med = (f) => {
        const v = near.map(f).sort((x, y) => x - y);
        return v[v.length >> 1];
      };
      return (ref[k] = { xp: med((b) => b.xp), hp: med((b) => b.hp) });
    },
    RO = {};
  for (const x of Object.values(ACTIONS)) if (x && !x.retired && !isBW(x)) for (const k in x.out || {}) RO[k] ||= x;
  const recipeOf = (id) => RO[id],
    fix = (a, k, v) => {
      // v14.67: where the XP rule owns a recipe's XP (a live c(level) × hp getter) leave it: overwriting it here made
      // star XP flip to a raw value every 5 s until the XP rule put the getter back.
      if ("xp" === k && Object.getOwnPropertyDescriptor(a, "xp")?.get?._xpr) return;
      try {
        Object.defineProperty(a, k, { value: v, writable: !0, configurable: !0, enumerable: !0 });
      } catch (e) {
        a[k] = v;
      }
    },
    setAll = (a, xp, hp) => {
      (fix(a, "xp", xp), fix(a, "hp", hp));
      for (const k of ["_finXp", "_xpS", "_xpSet", "xpOld"]) k in a && (a[k] = xp);
      for (const k of ["_finHp", "hpOld"]) k in a && (a[k] = hp);
    };
  for (const a of Object.values(ACTIONS)) {
    if (!a || a.retired || isBW(a) || !NS.includes(a.st) || /^jw_/.test(a.id)) continue;
    const s = sOf(a);
    if (!(s >= 1)) continue;
    const R = refOf(a.st, lOf(a));
    let k = 1;
    try {
      k = kOf(STATIONS[a.st]?.skill, s) || 1;
    } catch (e) {}
    setAll(a, Math.round(R.xp / k), Math.max(1, Math.round(R.hp / k)));
  }
  for (const a of Object.values(ACTIONS)) {
    const mm = /^bind_(melee|ranged|magic)_(.+)$/.exec(a?.id || "");
    if (!mm || sOf(a) < 1) continue;
    const g = ACTIONS[`bind_${mm[1]}_gold`];
    if (!g) continue;
    const gp = Object.keys(g.inp)
        .map(recipeOf)
        .filter(Boolean)
        .reduce((s, x) => s + x.hp, 0),
      np = Object.keys(a.inp)
        .map(recipeOf)
        .filter(Boolean)
        .reduce((s, x) => s + x.hp, 0);
    gp > 0 && np > 0 && fix(a, "hp", Math.round(np * (g.hp / gp)));
  }
  const rate = (a) => {
    const R = refOf(a.st, lOf(a));
    return R.xp / Math.max(1, R.hp);
  };
  for (const a of Object.values(ACTIONS)) /^bind_/.test(a?.id || "") && sOf(a) >= 1 && fix(a, "xp", Math.round(a.hp * rate(a)));
  for (const a of Object.values(ACTIONS)) {
    const mm = /^work_(.+)_w1$/.exec(a?.id || "");
    if (!mm || /^set_/.test(mm[1]) || sOf(a) < 1) continue;
    const base = recipeOf(mm[1]);
    if (!base) continue;
    const gid = mm[1].replace(/(bronze|iron|steel|bluesteel|ancientmetal|volcanic|dusksteel|dragon|primal)/, "gold"),
      gw = ACTIONS[`work_${gid}_w1`],
      gb = recipeOf(gid),
      r = gw && gb && gb.hp > 0 ? gw.hp / gb.hp : 30;
    fix(a, "hp", Math.round(base.hp * r));
  }
  for (const a of Object.values(ACTIONS)) {
    if (!/^work_/.test(a?.id || "") || sOf(a) < 1) continue;
    let m,
      H = a.hp;
    if ((m = a.id.match(/^work_set_(.+)_w(\d)$/))) {
      const b = ACTIONS["bind_" + m[1]];
      b && (H = b.hp * (+m[2] + 1));
    } else if ((m = a.id.match(/^work_(.+)_w(\d)$/))) {
      const w1 = ACTIONS[`work_${m[1]}_w1`];
      w1 && (H = w1.hp * +m[2]);
    }
    (fix(a, "hp", Math.round(H)), fix(a, "xp", Math.round(H * rate(a))));
  }
}
(setTimeout(() => {
  try {
    sxApply();
  } catch (e) {}
}, 60),
  setTimeout(() => {
    try {
      sxApply();
    } catch (e) {}
  }, 400));
let SX_T = 0;
const sxSoon = () => {
  (clearTimeout(SX_T),
    (SX_T = setTimeout(() => {
      try {
        sxApply();
      } catch (e) {}
    }, 50)));
};
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    return (sxSoon(), r);
  })(applyStars);
try {
  profBoostXP = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      return (sxSoon(), r);
    })(profBoostXP);
} catch (e) {}
//# sourceURL=starxp.js
