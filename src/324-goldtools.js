const GT_GOLD = [];
for (const sk of Object.keys(AC_TIERS)) {
  const L = AC_TIERS[sk];
  if (!L || L.length < 2) continue;
  const fe = L[1];
  if (!fe?.id) continue;
  const gid = fe.id.startsWith("iron_") ? fe.id.replace(/^iron_/, "gold_") : fe.id.replace(/_1$/, "_gold");
  if (ITEMS[gid]) continue;
  const mults = L.map((t) => t.mult || 1),
    reqSk = Object.keys(fe.req || {})[0] || sk,
    g = {
      ...fe,
      id: gid,
      name: fe.name.replace(/^Ferrous/, "Gold"),
      value: Math.round(4 * (fe.value || 40)),
      tint: "#d9b23a",
      tier: 3,
      mult: mults[2] || 2,
      req: { [reqSk]: 70 },
      _req: { [reqSk]: 70 },
      _star: 0,
    };
  ITEMS[gid] = g;
  for (let i = L.length - 1; i >= 2; i--) L[i].mult = mults[i + 1] || +(1.5 * mults[i]).toFixed(2);
  L.splice(2, 0, g);
  const fa = Object.values(ACTIONS).find((a) => a.out?.[fe.id] && !a.retired && "anvil" === a.st);
  if (fa) {
    const n = Math.max(3, (fa.inp?.iron_bar || 3) + 1),
      lv = 66;
    ACTIONS[`a_${gid}`] = {
      ...fa,
      id: `a_${gid}`,
      name: g.name,
      metal: "gold",
      lvl: lv,
      _L: lv,
      inp: { gold_bar: n },
      out: { [gid]: 1 },
      icon: gid,
      xp: 1.6 * (fa.xp || 50),
      _finXp: 1.6 * (fa._finXp || fa.xp || 50),
      _lock: !1,
    };
  }
  try {
    const A = ACTIONS[`a_${gid}`];
    if (A) for (const k of ["lvl", "_L"]) Object.defineProperty(A, k, { get: () => 66, set: () => {}, configurable: !0 });
  } catch (e) {}
  GT_GOLD.push(gid);
  try {
    ITEM_ART?.[fe.id] && (ITEM_ART[gid] = { ...ITEM_ART[fe.id], as: ITEM_ART[fe.id].as || fe.id, gold: 1 });
  } catch (e) {}
}
try {
  for (const gid of GT_GOLD) {
    const sl = ITEMS[gid].slot;
    TOOL_LADDER[sl] && !TOOL_LADDER[sl].includes(ITEMS[gid]) && TOOL_LADDER[sl].push(ITEMS[gid]);
  }
  for (const k in TOOL_RANK) "basic_rod" !== k && delete TOOL_RANK[k];
} catch (e) {
  console.warn("goldtools ladder", e);
}
itemIcon = ((o) =>
  function (id) {
    const h = o.apply(this, arguments);
    try {
      if (GT_GOLD.includes(id) && /<svg /.test(h) && !/filter:/.test(h))
        return h.replace("<svg ", `<svg style="filter:grayscale(1) ${shedTint(2)}" `);
    } catch (e) {}
    return h;
  })(itemIcon);
try {
  for (const k in _iconCache) delete _iconCache[k];
} catch (e) {}
//# sourceURL=goldtools.js
