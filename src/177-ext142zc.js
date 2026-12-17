"use strict";
{
  const half = (t) => Math.max(1, Math.round(t / 2));
  for (const t of Object.values(ACTIONS)) {
    if (!t || t.retired || t.star || t.crate) continue;
    const e = STATIONS[t.st]?.skill;
    if (!e || PACE_CB.has(e)) continue;
    if ((!t.inp || !Object.keys(t.inp).length || ["field", "pasture"].includes(t.st)) && t.out)
      for (const e in t.out) t.out[e] >= 3 && (t.out[e] = half(t.out[e]));
    t.thieve?.loot &&
      (t.thieve.loot = t.thieve.loot.map(([t, e, n, o]) => ((o || n) >= 3 ? [t, e, half(n || 1), half(o || n || 1)] : [t, e, n, o])));
  }
}
const FIND_REF = 20;
for (const t in BONUS_DROPS) {
  const e = BONUS_DROPS[t],
    n = e.chance;
  Object.defineProperty(e, "chance", {
    configurable: !0,
    enumerable: !0,
    get() {
      const e = Math.max(20, M.rate?.[t] || 0);
      return n * Math.sqrt(20 / e);
    },
  });
}
const FIND_BUF = {};
let FIND_T = 0;
rareGet = ((t) =>
  function (e, n, o) {
    if (OFF || "drop" === o || "artifact" === o || (ITEMS[e]?.value || 0) >= 1e6) return t.apply(this, arguments);
    add(e, n);
    try {
      S.stats.rares += n;
    } catch (t) {}
    ((FIND_BUF[e] = (FIND_BUF[e] || 0) + n),
      FIND_T ||
        (FIND_T = setTimeout(() => {
          FIND_T = 0;
          const t = Object.entries(FIND_BUF);
          if (!t.length) return;
          const e =
            t
              .sort((t, e) => e[1] - t[1])
              .slice(0, 4)
              .map(([t, e]) => `${fmt(e)} ${ITEMS[t]?.name || t}`)
              .join(", ") + (t.length > 4 ? ` +${t.length - 4} more` : "");
          for (const t of Object.keys(FIND_BUF)) delete FIND_BUF[t];
          try {
            toast(`✨ Found: ${e}`, "rare", 3500);
          } catch (t) {}
        }, 4e3)));
  })(rareGet);
const ECON = { raw: 0.5, margin0: 0.1, marginL: 0.3, marginS: 0.08, gearAdj: -0.05, marginMax: 0.6 },
  econRate = (t, e) => xpTierRate(Math.min(14, t || 0), e || 1) / 3e3;
function econRevalue() {
  const t = "function" == typeof unitEfforts ? unitEfforts() : {},
    e = {},
    n = {};
  for (const o of Object.values(ACTIONS)) {
    if (!o || o.retired || o.star || o.crate || !(o.hp > 0)) continue;
    const s = STATIONS[o.st]?.skill;
    if (!s || PACE_CB.has(s)) continue;
    const c = o.spot ? o.spot.map(([t]) => [t, 1]) : Object.entries(o.out || {});
    if (!c.length && !o.thieve?.loot) continue;
    const i = o.inp && Object.keys(o.inp).length && !["field", "pasture"].includes(o.st);
    for (const [s] of c)
      !ITEMS[s] || ITEMS[s].untradeable || ITEMS[s].cosmetic || (i ? (e[s] ||= []).push(o) : (n[s] ||= []).push([o, t[s] ?? o.hp]));
    if (o.thieve?.loot)
      for (const [t, e, s, c] of o.thieve.loot) ITEMS[t] && e > 0 && (n[t] ||= []).push([o, o.hp / (e * (((s || 1) + (c || s || 1)) / 2))]);
  }
  const o = {};
  for (const t in ITEMS) o[t] = ITEMS[t].value;
  const s = {};
  for (const t in n) {
    if (e[t]) continue;
    let o = 1 / 0;
    for (const [e, s] of n[t]) o = Math.min(o, s * econRate(e._s0 ?? e._s, e._L) * ECON.raw);
    isFinite(o) && (s[t] = o);
  }
  for (let t = 0; t < 6; t++)
    for (const t in e) {
      let n = 1 / 0;
      for (const c of e[t]) {
        let e = 0,
          i = !0;
        for (const [t, n] of Object.entries(c.inp || {})) {
          const c = s[t] ?? o[t];
          if (null == c) {
            i = !1;
            break;
          }
          e += c * n;
        }
        if (!i) continue;
        const a = c.out?.[t] || 1,
          r = c._L || 1,
          l = c._s0 ?? c._s ?? 0,
          f = Math.min(
            ECON.marginMax,
            Math.max(0.03, ECON.margin0 + ECON.marginL * (r / 99) + ECON.marginS * l + (ITEMS[t].slot ? ECON.gearAdj : 0)),
          );
        n = Math.min(n, (e / a) * (1 + f));
      }
      isFinite(n) && (s[t] = n);
    }
  let c = 0;
  for (const t in s) {
    const e = ITEMS[t];
    !e || e.untradeable || e.cosmetic || ((e.value = s[t] < 0.5 ? 0 : Math.max(1, Math.round(s[t]))), c++);
  }
  try {
    const t = "function" == typeof barScale && S?.asc ? barScale() : 1;
    for (const e of STATION_ACTIONS.anvil || []) {
      const n = e.base && Object.keys(e.out || {})[0];
      n && null != s[n] && (e.base.val = ITEMS[n].value / t);
    }
  } catch (t) {}
  for (const t in ITEMS) {
    if (!t.includes("__q")) continue;
    const e = qBase(t);
    null != s[e] && o[e] && (ITEMS[t].value = Math.max(1, Math.round(ITEMS[e].value * (o[t] / o[e]))));
  }
  console.log("v10.73 prices from effort:", c, "items");
}
sellPrice = ((t) =>
  function (e) {
    return (ITEMS[e]?.value || 0) <= 0 ? 0 : t.apply(this, arguments);
  })(sellPrice);
//# sourceURL=ext142zc.js
