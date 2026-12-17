"use strict";
const STAR_STRETCH = [0, 1, 3, 4, 6, 7, 9, 10],
  starStretch = (t) => (t <= 7 ? STAR_STRETCH[Math.max(0, t)] : t + 3);
itemStar = ((t) =>
  function (e) {
    const n = starStretch(t.apply(this, arguments));
    return e?.slot && "tool" !== e.cat && !["pickaxe", "hatchet", "rod", "mattock", "ammo"].includes(e.slot) ? Math.ceil(n / 2) : n;
  })(itemStar);
try {
  for (const t in ITEMS) delete ITEMS[t]._star;
} catch (t) {}
const TRIB_MIN = 30;
function tribRng(t) {
  let e = 0;
  for (const n of t) e = (31 * e + n.charCodeAt(0)) >>> 0;
  return () => ((e = (1664525 * e + 1013904223) >>> 0), e / 4294967296);
}
function tribMake(t) {
  const e = rankOf(t),
    n = [];
  for (const e of SKILL_STATIONS[t] || [])
    for (const o of STATION_ACTIONS[e] || []) {
      if (!o || o.retired || o.star || o.crate || o._lock || o.lvl > LV[t] || (o.lvl ?? 0) >= 9999) continue;
      const s = Object.entries(o.out || {}).filter(([t]) => ITEMS[t] && !ITEMS[t].untradeable);
      if (!s.length && !o.spot) continue;
      if (o.inp && Object.keys(o.inp).some((t) => !ITEMS[t])) continue;
      const l = (Math.max(1, M.rate?.[e] || 0) / Math.max(1, o.hp)) * 60;
      if (o.spot)
        for (const [t, e] of o.spot)
          ITEMS[t] && n.push({ id: t, perMin: ((l / 3) * e) / o.spot.reduce((t, e) => t + e[1], 0), lvl: o._L ?? o.lvl, s: o._s || 0 });
      else for (const [t, e] of s) n.push({ id: t, perMin: l * e, lvl: o._L ?? o.lvl, s: o._s || 0 });
    }
  const o = {};
  for (const t of n) (!o[t.id] || t.perMin > o[t.id].perMin) && (o[t.id] = t);
  const s = Object.values(o).sort((t, e) => e.s - t.s || e.lvl - t.lvl);
  if (!s.length) return null;
  const l = tribRng(`${t}|${e}|${tcount()}`),
    r = Math.max(1, Math.ceil(s.length / 3)),
    pickFrom = (t, e) => {
      const n = s.slice(t, Math.max(t + 1, e));
      return n.length ? n[Math.floor(l() * n.length)] : null;
    },
    i = [s[0], pickFrom(1, r + 1), pickFrom(r + 1, s.length)].filter(Boolean).filter((t, e, n) => n.findIndex((e) => e.id === t.id) === e),
    a = [0.5, 0.3, 0.2].slice(0, i.length),
    c = a.reduce((t, e) => t + e, 0);
  return i.map((t, e) => [t.id, Math.max(10, Math.round((30 * t.perMin * a[e]) / c))]);
}
((skCost = ((t) =>
  function (e) {
    const n = t.apply(this, arguments);
    let o = null;
    try {
      PACE_CB.has(e) || (o = tribMake(e));
    } catch (t) {}
    if (!o) return n;
    let s = 1;
    try {
      ((s *= 1 - 0.1 * (SN_ID ? apLvl(SN_ID) : 0)), (s *= 1 - 0.03 * (S.sperks?.thrift || 0)));
    } catch (t) {}
    return ((n.items = o.map(([t, e]) => [t, Math.max(1, Math.ceil(e * Math.max(0.1, s)))])), n);
  })(skCost)),
  (spotPool = function (t) {
    const e = (t.lvl ?? t._L ?? 1) - (t._L ?? t.lvl ?? 1),
      n = (t.spot || []).filter(([, , t]) => LV.fishing >= Math.max(1, (t || 1) + e));
    return n.length ? n : (t.spot || []).slice(0, 1);
  }),
  (VIEWS.skill = ((t) =>
    function () {
      const e = t();
      if ("fishing" !== UI.skill) return e;
      const n = document.createElement("template");
      return (
        (n.innerHTML = e),
        n.content.querySelectorAll('[data-st="fish"][data-id]').forEach((t) => {
          const e = ACTIONS[t.dataset.id];
          if (!e?.spot || t.querySelector(".fish-list")) return;
          const n = new Set(spotPool(e).map((t) => t[0])),
            o = document.createElement("div");
          ((o.className = "fish-list"),
            (o.innerHTML =
              "🐟 " +
              e.spot
                .map(([t]) => `<span class="${n.has(t) ? "" : "muted"}">${ITEMS[t]?.name?.replace(/^Raw /, "") || t}</span>`)
                .join(" · ")));
          (t.querySelector(".ar-main") || t).appendChild(o);
        }),
        n.innerHTML
      );
    })(VIEWS.skill)));
{
  const t = document.createElement("style");
  ((t.textContent =
    ".fish-list{display:block;font-size:.72rem;color:#9ad0ff;margin-top:2px}.fish-list .muted{opacity:.55}.ar-loot{display:none}"),
    document.head.appendChild(t));
}
try {
  (applyStars(), recalc());
} catch (t) {}
//# sourceURL=ext142zb.js
