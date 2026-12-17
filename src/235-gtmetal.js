"use strict";
const GTM_TOOLS = TOOLS2.filter(([t, sk]) => SKILL_ORDER.includes(sk)).map((t) => t[0]),
  GTM_NAME = (m) => (ITEMS[`${m}_pickaxe`]?.name || "").replace(/ Pickaxe$/i, "") || cap1(m),
  GTM_ART = { 0: "bronze", 1: "ferrous", 2: "steel", 3: "bluesteel", 4: "ancient", 5: "volcanic" },
  GTM_ACTS = [],
  GTM_VAL = {};
function gtmSync() {
  for (const id in GTM_VAL) ITEMS[id] && null != GTM_VAL[id] && (ITEMS[id].value = GTM_VAL[id]);
  for (const [a, pk] of GTM_ACTS)
    ((a.lvl = pk.lvl),
      (a._lock = pk._lock),
      (a._L = pk._L),
      (a._s = pk._s),
      (a._E = pk._E),
      (a.inp = { ...pk.inp }),
      (a.xp = pk.xp),
      (a.hp = pk.hp));
}
MT_METALS.forEach((m, g) => {
  if (!GRADES[g]) return;
  const metal = GTM_NAME(m);
  for (const [t] of TOOLS2) {
    const it = ITEMS[`gt_${t}_${g}`];
    !it || it.id in GTM_VAL || ACTIONS[`a_${m}_${t}gt`] || (GTM_VAL[it.id] = it.value);
  }
  for (const [t, sk, label] of TOOLS2) {
    const it = ITEMS[`gt_${t}_${g}`];
    it &&
      ((it.name = `${metal} ${label}`),
      (it.desc = `${SKILLS[sk]?.name || sk} tool. ${metal} tier: as strong as a ${metal} pickaxe is for Mining.`),
      GTM_ART[g] ? (TA_ART[it.id] = `${GTM_ART[g]}_${t}`) : delete TA_ART[it.id]);
  }
  for (const t of ["pickaxe", "hatchet", "rod"]) {
    const id = `mt_${t}_${g}`;
    ITEMS[id] && (GTM_ART[g] ? (TA_ART[id] = `${GTM_ART[g]}_${t}`) : delete TA_ART[id]);
  }
  const pk = ACTIONS[`a_${m}_pickaxe`];
  if (!pk) return;
  const list = STATION_ACTIONS[pk.st];
  let at = list.indexOf(pk);
  for (const t of GTM_TOOLS) {
    const out = `gt_${t}_${g}`;
    if (!ITEMS[out]) continue;
    const id = `a_${m}_${t}gt`;
    let a = ACTIONS[id];
    if (!a) {
      a = { ...pk, id: id, out: { [out]: 1 } };
      for (const k of ["retired", "hpOld", "xpOld"]) delete a[k];
      ((ACTIONS[id] = a), list.splice(++at, 0, a), (globalThis.__ladDirty = !0));
    }
    ((a.name = ITEMS[out].name),
      (a.icon = out),
      (a.gtm = 1),
      (SOURCES[out] ||= []).includes(`Anvil: ${a.name}`) || SOURCES[out].unshift(`Anvil: ${a.name}`),
      (SOURCES[out] = SOURCES[out].filter(
        (s) =>
          !/^Anvil: (Rusty|Used|Slightly Worn|Decent|Pretty Good|Great|Excellent|Pristine|Artisan|Epic|Supreme|Mythic|Holy|Ascendant|Celestial|Eternal|Godly|Primordial) /.test(
            s,
          ) || s === `Anvil: ${a.name}`,
      )),
      GTM_ACTS.push([a, pk]));
  }
});
const gtmHide = (fn) =>
  function () {
    for (const [a] of GTM_ACTS) a.retired = !0;
    try {
      return fn.apply(this, arguments);
    } finally {
      for (const [a] of GTM_ACTS) delete a.retired;
    }
  };
try {
  spBuild = gtmHide(spBuild);
} catch (e) {}
try {
  ladBuild = gtmHide(ladBuild);
} catch (e) {}
try {
  fillBuild = gtmHide(fillBuild);
} catch (e) {}
try {
  spSmithPos = gtmHide(spSmithPos);
} catch (e) {}
applyStars = ((o) =>
  function () {
    const r = o.apply(this, arguments);
    try {
      gtmSync();
    } catch (e) {}
    return r;
  })(applyStars);
try {
  recalc4 = ((o) =>
    function () {
      const r = o.apply(this, arguments);
      try {
        gtmSync();
      } catch (e) {}
      return r;
    })(recalc4);
} catch (e) {}
try {
  for (const k in _iconCache) delete _iconCache[k];
} catch (e) {}
setTimeout(() => {
  try {
    (gtmSync(), (USES = null), (UI.force = !0), render());
  } catch (e) {}
}, 0);
//# sourceURL=gtmetal.js
