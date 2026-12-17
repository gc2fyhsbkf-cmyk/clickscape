"use strict";
// v14.64 · Brewing tidy
// 1. The old herb set (12 herbs from before magic herbs) has no recipe left. Every one is swapped for the magic herb of
//    its tier wherever it drops, and any in the bank are swapped 1 for 1. Their seeds become magic herb seeds.
//    Salamander Eye and Scalethorn (only used by graded oils) go too: sold for their value.
// 2. Graded oils and lacquers (Super → Ultimate) use the same kind of ingredients as the basic ones, scaled up:
//    a higher magic herb, fish oil (oils) or tier logs + sap (lacquers), the part of the monster type the coat works on,
//    bones, and Kingsroot at Ultimate.
const BR_OLD = ["ghostsage", "embercress", "frostmint", "halowort", "mendleaf", "sunfennel", "dozebloom", "ironroot", "briarrose", "rockroot", "fangbane", "duskbell"],
  BR_MAP = {},
  BR_SELL = new Set(["eye_of_newt", "potato_cactus", "newt_pond_seed", "potato_cactus_crop_seed"]);
BR_OLD.forEach((h, i) => {
  const k = Math.min(7, 1 + Math.floor(i / 2));
  BR_MAP[h] = `mherb_${k}`;
  ITEMS[`${h}_seed`] && ITEMS[`mherb_seed_${k}`] && (BR_MAP[`${h}_seed`] = `mherb_seed_${k}`);
});
const brSwap = (id) => BR_MAP[id] || id;
function brDrops() {
  for (const m of MONSTERS) {
    if (!m) continue;
    for (const key of ["drops", "_mtDrops", "d0", "_ltFrom"]) {
      const L = m[key];
      if (!Array.isArray(L)) continue;
      for (let i = L.length - 1; i >= 0; i--) {
        const d = L[i];
        if (!Array.isArray(d)) continue;
        if (BR_SELL.has(d[0])) L.splice(i, 1);
        else if (BR_MAP[d[0]]) d[0] = BR_MAP[d[0]];
      }
    }
  }
}
try {
  brDrops();
  if (LADDER_ORDER?.herb) LADDER_ORDER.herb = LADDER_ORDER.herb.map(brSwap);
  for (const T of [typeof SEED_TABLE !== "undefined" ? SEED_TABLE : null])
    if (Array.isArray(T)) for (let i = T.length - 1; i >= 0; i--) BR_SELL.has(T[i][0]) ? T.splice(i, 1) : BR_MAP[T[i][0]] && (T[i][0] = BR_MAP[T[i][0]]);
  for (const c of ["supplies", "seeds", "food"]) SHOP[c] && (SHOP[c] = SHOP[c].filter((x) => !BR_MAP[x.id] && !BR_SELL.has(x.id)));
  for (const id of [...BR_OLD, ...Object.keys(BR_MAP), ...BR_SELL]) SOURCES[id] = [];
  ACTIONS.pa_newt_pond && ((ACTIONS.pa_newt_pond.retired = !0), (ACTIONS.pa_newt_pond.lvl = 9999));
  typeof CV_STOCK !== "undefined" && (CV_STOCK = null);
  globalThis.__ladDirty = !0;
} catch (e) {
  console.warn("brew herbs", e);
}
ltAll = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      brDrops();
    } catch (e) {}
    return r;
  })(ltAll);
for (const ms of [700, 2500, 9000])
  setTimeout(() => {
    try {
      brDrops();
    } catch (e) {}
  }, ms);
add = ((o) =>
  function (id, n) {
    if (BR_MAP[id]) return o.call(this, BR_MAP[id], ...[].slice.call(arguments, 1));
    if (BR_SELL.has(id)) {
      const v = Math.max(1, ITEMS[id]?.value || 1) * (n || 1);
      S.coins += v;
      return;
    }
    return o.apply(this, arguments);
  })(add);
function brMigrate() {
  if (!S || S.brew64) return;
  S.brew64 = 1;
  let sold = 0;
  const swaps = [];
  for (const id of Object.keys(S.bank || {})) {
    const n = S.bank[id] || 0;
    if (!n) continue;
    if (BR_MAP[id]) ((S.bank[BR_MAP[id]] = (S.bank[BR_MAP[id]] || 0) + n), delete S.bank[id], swaps.push(`${fmt(n)} ${ITEMS[id]?.name || id}`));
    else if (BR_SELL.has(id)) ((sold += Math.max(1, ITEMS[id]?.value || 1) * n), delete S.bank[id]);
  }
  sold && (S.coins += sold);
  (swaps.length || sold) &&
    setTimeout(() => {
      try {
        toast(`🌿 Old herbs swapped for magic herbs${swaps.length ? ` (${swaps.slice(0, 3).join(", ")}${swaps.length > 3 ? "…" : ""})` : ""}${sold ? `, and 🪙${fmt(sold)} for retired ingredients` : ""}.`, "pet", 6e3);
      } catch (e) {}
    }, 2500);
}
load = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      brMigrate();
    } catch (e) {}
    return r;
  })(load);
setTimeout(() => {
  try {
    brMigrate();
  } catch (e) {}
}, 0);
// graded oils and lacquers
function brGrades() {
  let n = 0;
  for (const a of STATION_ACTIONS.herb || []) {
    const m = /^h_(oil|lac)_([a-z]+)_(\d)_g(\d)$/.exec(a?.id || "");
    if (!m || !a.inp) continue;
    const [, kind, vs, tS, gS] = m,
      ti = +tS - 1,
      g = +gS,
      base = ACTIONS[`h_${kind}_${vs}_${ti + 1}`];
    if (!base?.inp) continue;
    const bone = Object.keys(base.inp).find((k) => /bones|ashes/.test(k)),
      inp = {};
    bone && (inp[bone] = a.inp[bone] || base.inp[bone] * 2);
    const herbN = Object.entries(base.inp).find(([k]) => /^mherb_/.test(k))?.[1] || 1;
    inp[`mherb_${Math.min(7, ti + 1 + g)}`] = herbN + g - 1;
    if (kind === "oil") inp.fish_oil = (ti + 1) * (g + 1);
    else {
      const log = Object.keys(base.inp).find((k) => /logs$/.test(k));
      log && (inp[log] = base.inp[log]);
      inp.sap = (ti + 1) * g;
    }
    const pt = OIL_PART?.[vs]?.[0];
    pt && (inp[pt] = g);
    a.inp.kingsroot && (inp.kingsroot = a.inp.kingsroot);
    a.inp = inp;
    n++;
  }
  return n;
}
try {
  brGrades();
  USES = null;
} catch (e) {
  console.warn("brew grades", e);
}
//# sourceURL=brew.js
