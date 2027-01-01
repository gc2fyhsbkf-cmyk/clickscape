"use strict";
const MKT_HALF = 72e5;
function mktDepthCoins() {
  return 3e9 * Math.pow(2, S.trans?.count || 0);
}
const mktDepth = (t) => Math.max(200, mktDepthCoins() / Math.max(1, ITEMS[t]?.value || 1));
function mktFlood(t) {
  const e = S.mkt?.[t];
  return e ? e[0] * Math.pow(0.5, (now() - e[1]) / 72e5) : 0;
}
const mktFactor = (t) => {
    const e = mktDepth(t);
    return e / (e + mktFlood(t));
  },
  mktQuote = (t, e, a) => {
    const o = mktDepth(t),
      s = mktFlood(t);
    return Math.floor(a * o * Math.log1p(e / (o + s)));
  };
function mktTag(t) {
  const e = mktFactor(t);
  return e > 0.97 ? "" : `<span class="cb-red">📉 market flooded: ${Math.round(100 * e)}% price</span>`;
}
((saleTake = function (t, e, a) {
  if (e <= 0) return 0;
  const o = mktQuote(t, e, a),
    s = mktFlood(t) + e;
  return (((S.mkt ||= {})[t] = [s, now()]), s < 0.001 * mktDepth(t) && delete S.mkt[t], o);
}),
  (geBuyPrice = ((t) =>
    function (e) {
      return Math.max(t(e), Math.ceil(ITEMS[e].value * Math.max(1, M.sell) * geF(e) * 1.05));
    })(geBuyPrice)));
const NOBUY = new Set([
  "rift_essence",
  "celestial_core",
  "echo_shard",
  "leviathan_scale",
  "star_coral",
  "voidborn_pearl",
  "dragon_metal_shard",
  "pirate_doubloon",
]);
(ATIERS.forEach((t) => {
  (NOBUY.add(t.id + "_ore"), NOBUY.add(t.id + "_bar"), Object.keys(t.extra || {}).forEach((t) => NOBUY.add(t)));
}),
  (geBuy = ((t) =>
    function (e, a) {
      return NOBUY.has(e) ? toast(`${ITEMS[e].name} can't be bought: gather, loot or sail for it yourself.`, "warn") : t(e, a);
    })(geBuy)),
  (geRow = ((t) =>
    function (e, a) {
      if ("sell" !== a && NOBUY.has(e))
        return `<div class="ge-row"><span class="ar-icon">${itemIcon(e)}</span><span class="ar-main"><b>${ITEMS[e].name}</b><small class="muted">Not for sale: gather, loot or sail for it</small></span></div>`;
      const o = t(e, a),
        s = "sell" === a ? mktTag(e) : "";
      return s ? o.replace("</small></span>", ` · ${s}</small></span>`) : o;
    })(geRow)));
const AUTO_MAX_VALUE = 150,
  AUTO_OK = new Set();
for (const t of STATION_ACTIONS.herb || [])
  for (const e in t.inp || {})
    ITEMS[e] &&
      "herb" !== ITEMS[e].kind &&
      "farm" !== ITEMS[e].cat &&
      !(STATION_ACTIONS.herb || []).some((t) => t.out?.[e]) &&
      AUTO_OK.add(e);
((autoSupplyTick = function () {
  if (S.autoSupply && "ironman" !== activeChal())
    for (const t in S.autoSupply) {
      if (!S.autoSupply[t]) continue;
      const e = ACTIONS[S.target[t]];
      if (!e?.inp) continue;
      const a = (M.rate[t] || 0) / Math.max(1, e.hp),
        o = Math.max(10, Math.ceil(60 * a));
      for (const [t, a] of Object.entries(e.inp)) {
        const e = a * o - have(t);
        if (e <= 0 || !GE_SET.has(t) || NOBUY.has(t) || (ITEMS[t].value > 150 && !AUTO_OK.has(t))) continue;
        const s = geBuyPrice(t),
          n = Math.min(e, Math.floor((0.25 * S.coins) / s));
        n > 0 &&
          ((S.coins -= n * s),
          add(t, n),
          ((S.bought ||= {})[t] = (S.bought[t] || 0) + n),
          (S.lifetime.autoSpent = (S.lifetime.autoSpent || 0) + n * s));
      }
    }
}),
  (viewSkill = ((t) =>
    function () {
      return t()
            .replace(/<div class="panel buybar">[\s\S]*?<\/div>/, "")
            .replace(
              /Buying missing ingredients from the Trading Post[^<]*/,
              "Topping up cheap basic ingredients (worth ≤ 🪙150) from the Trading Post",
            )
            .replace(
              "Automatically buy this recipe’s missing ingredients",
              "Automatically buy cheap basic ingredients (vials, feathers, essence…)",
            );
    })(viewSkill)),
  (openItemModal = ((t) =>
    function (e, a) {
      t(e, a);
      const o = $("#modal");
      if (!o || a) return;
      (NOBUY.has(e) && o.querySelectorAll('[data-act="ge-x"][data-mode="buy"]').forEach((t) => t.remove()),
        o.querySelectorAll('[data-act="sell"],[data-act="ge-sell"]').forEach((t) => {
          const a = +t.dataset.q,
            o = t.querySelector("small");
          if (!a || !o) return;
          const s = "sell" === t.dataset.act ? sellPrice(e) : geSellPrice(e);
          o.textContent = "🪙" + fmt(mktQuote(e, a, s));
        }));
      const s = mktTag(e),
        n = o.querySelector(".item-modal p, p");
      s &&
        n &&
        n.insertAdjacentHTML(
          "afterend",
          `<p class="small">${s} <span class="muted">· selling lots of one item drops its price; it recovers over a few hours</span></p>`,
        );
    })(openItemModal)),
  (function () {
    for (const t of Object.values(ACTIONS)) {
      if (!t.inp || !t.out) continue;
      const e = Object.entries(t.inp).reduce((t, [e, a]) => t + (ITEMS[e]?.value || 0) * a, 0);
      if (e <= 0) continue;
      const a = Object.entries(t.out).filter(([t]) => ITEMS[t]);
      if (1 !== a.length) continue;
      const [o, s] = a[0],
        n = Math.ceil((4 * e) / s);
      ITEMS[o].value > n && ITEMS[o].value > 2e3 && (ITEMS[o].value = n);
    }
  })());
const SELL_SOFT = 10,
  PROD_SOFT = 1 / 0,
  soft = (t, e) => (t <= e ? t : e * Math.sqrt(t / e));
((recalc4 = ((t) =>
  function () {
    if ((t(), S?.asc)) {
      ((M.sellRaw = M.sell), (M.sell = soft(M.sell, 10)), (M.prodRaw = 0), (M.prodEff = 0));
      for (const t of STATION_ORDER) {
        const e = (1 + 0.01 * LV[STATIONS[t].skill]) * toolMult(t) || 1,
          a = 0.5 * (S.workers[t] || 0),
          o = M.tap[t] / e;
        if (((M.tap[t] = e * soft(o, 1 / 0)), a > 0)) {
          const o = M.rate[t] / (a * e);
          ((M.rate[t] = a * e * soft(o, 1 / 0)), o > M.prodRaw && ((M.prodRaw = o), (M.prodEff = soft(o, 1 / 0))));
        }
      }
      ((M.rate.harbour = 0), (M.tap.harbour = 0));
    }
  })(recalc4)),
  (viewStats2 = ((t) =>
    function () {
      return (
        t() +
        `<div class="panel small"><h3>📉 Sell soft cap</h3><p>Your sell bonus grows more slowly past ×10 (square root of the extra).</p>\n    <p>Sell bonus: ×${fmtD(M.sellRaw || M.sell)} → <b>×${fmtD(M.sell)}</b> <span class="muted">(full value up to ×10)</span></p></div>`
      );
    })(viewStats2)),
  (VIEWS.stats = ((t) =>
    function () {
      return rebrand(t());
    })(viewStats2)));
// v14.84: Sailing voyages (the fleet) deleted (cut in v14.55).
for (const t of ["star_coral", "voidborn_pearl", "dragon_metal_shard", "pirate_doubloon", "trade_goods"])
  SOURCES[t] && (SOURCES[t] = SOURCES[t].map((t) => t.replace(/^Sailing/, "Sailing voyage")));
function boot21() {
  (boot20(), recalc(), (UI.force = !0), render());
}
((VIEWS.skill = ((t) =>
    function () {
      return rebrand(t());
    })(viewSkill)));
//# sourceURL=ext21.js
