const srPieces = (id) => {
    const base = SETS[id]?.base || id,
      a = Object.values(ACTIONS).find((x) => x && x.out?.[base] && x.inp && Object.keys(x.inp).length >= 3);
    return a
      ? Object.keys(a.inp)
          .map((k) => ITEMS[k])
          .filter((x) => x && x.slot)
      : [];
  },
  SR_CACHE = {};
function srFix() {
  for (const id in SETS) {
    const it = ITEMS[id],
      D = SETS[id];
    if (!it || "leather" === D?.metal) continue;
    const pcs = (SR_CACHE[id] ||= srPieces(id));
    if (!pcs.length) continue;
    const r = {};
    for (const p of pcs)
      for (const [k, v] of Object.entries(p._req || p.req || {})) "number" == typeof v && v < 9999 && (r[k] = Math.max(r[k] || 0, v));
    if (!Object.keys(r).length) continue;
    let star = 0;
    try {
      star = Math.max(...pcs.map((p) => itemStar(p)));
    } catch (e) {}
    (JSON.stringify(it._req) === JSON.stringify(r) && it._star === star) || ((it._req = r), (it.req = { ...r }), (it._star = star));
  }
}
applyStars = ((o) =>
  function () {
    try {
      srFix();
    } catch (e) {}
    return o.apply(this, arguments);
  })(applyStars);
try {
  srFix();
} catch (e) {}
//# sourceURL=setreq.js
